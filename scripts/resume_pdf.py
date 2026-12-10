#!/usr/bin/env python3
"""Restore hyperlinks to the resume PDF and produce master + public copies.

The resume PDF is exported from HTML by headless Chrome (Skia), and there is no
source document to re-export from, so every fresh export loses its hyperlinks.
This script re-adds them by locating the header words with PyMuPDF.

Two outputs are needed:
  * MASTER: for sending to employers directly. Header links plus a tel: link
    on the phone number. Never commit it (it is gitignored).
  * PUBLIC: the copy served from the website (public/). It must NEVER carry the
    phone number. The number is redacted and replaced by "Phone on request",
    and the script verifies the result and exits nonzero if any digit group
    of the phone survives, anywhere in the text or the link annotations.

The phone number is detected from the PDF header with a regex, never stored
in this repo, because the repo is public.

Usage:
  python scripts/resume_pdf.py INPUT.pdf --master OUT_MASTER.pdf --public OUT_PUBLIC.pdf

Re-running on its own output is idempotent: existing URI links in the header
are removed before the links are added again.
"""
import argparse
import os
import re
import sys
import tempfile

import pymupdf

# Keep in sync by hand with src/data/profile.js (linkedin, github, portfolio).
LINKEDIN_URL = "https://www.linkedin.com/in/michael-decuire-649596196/"
GITHUB_URL = "https://github.com/Acevortic"
PORTFOLIO_URL = "https://acevortic.github.io/personal_website/"
# word text in the PDF header -> URL
WORD_LINKS = {"linkedin": LINKEDIN_URL, "github": GITHUB_URL, "portfolio": PORTFOLIO_URL}

PAD = 1.0
PUBLIC_PHONE_TEXT = "Phone on request"
# +1 optional, then 3-3-4 digits separated by space, dot, dash or parens.
PHONE_RE = re.compile(r"(?:\+\d{1,2}\s*)?\(?\d{3}\)?[\s.\-]*\d{3}[\s.\-]*\d{4}")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def warn(msg):
    print(f"WARNING: {msg}", file=sys.stderr)


def header_words(page):
    """Words of the first line containing the email, sorted left to right."""
    words = page.get_text("words")
    anchor = next((w for w in words if EMAIL_RE.match(w[4])), None)
    if anchor is None:
        sys.exit("ERROR: no email found on page 1; cannot locate the header")
    mid = (anchor[1] + anchor[3]) / 2
    line = [w for w in words if w[1] < mid < w[3]]
    return sorted(line, key=lambda w: w[0]), anchor


def find_phone(line):
    """Return (words, digit_groups) for the phone found in the header line."""
    text, spans = "", []
    for w in line:
        if text:
            text += " "
        spans.append((len(text), len(text) + len(w[4]), w))
        text += w[4]
    m = PHONE_RE.search(text)
    if not m:
        return [], []
    ws = [w for s, e, w in spans if s < m.end() and e > m.start()]
    return ws, re.findall(r"\d{3,}", m.group(0))


def union(ws):
    return pymupdf.Rect(min(w[0] for w in ws), min(w[1] for w in ws),
                        max(w[2] for w in ws), max(w[3] for w in ws))


def neighbour_span(page, anchor):
    """Span containing the email word: gives baseline, color and size."""
    for b in page.get_text("dict")["blocks"]:
        for ln in b.get("lines", []):
            for sp in ln["spans"]:
                if anchor[4] in sp["text"] and abs(sp["bbox"][1] - anchor[1]) < 2:
                    return sp
    sys.exit("ERROR: could not find the header span")


def add_link(page, rect, uri):
    r = pymupdf.Rect(rect.x0 - PAD, rect.y0 - PAD, rect.x1 + PAD, rect.y1 + PAD)
    page.insert_link({"kind": pymupdf.LINK_URI, "from": r, "uri": uri})


def build(src, dst, public):
    doc = pymupdf.open(src)
    page = doc[0]
    line, anchor = header_words(page)
    band = pymupdf.Rect(0, min(w[1] for w in line), page.rect.width, max(w[3] for w in line))
    phone_words, groups = find_phone(line)
    if not phone_words:
        warn("no phone number found in the header")
    span = neighbour_span(page, anchor)

    # Idempotence: drop existing URI links inside the header band.
    for lk in page.get_links():
        if lk["kind"] == pymupdf.LINK_URI and pymupdf.Rect(lk["from"]).intersects(band):
            page.delete_link(lk)

    phone_rect = union(phone_words) if phone_words else None
    if public and phone_rect:
        page.add_redact_annot(phone_rect, fill=(1, 1, 1))
        page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE)
        size = span["size"]
        while pymupdf.get_text_length(PUBLIC_PHONE_TEXT, "helv", size) > phone_rect.width:
            size -= 0.05
        c = span["color"]
        color = ((c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255)
        page.insert_text((phone_rect.x0, span["origin"][1]), PUBLIC_PHONE_TEXT,
                         fontname="helv", fontsize=size, color=color)

    if EMAIL_RE.match(anchor[4]):
        add_link(page, pymupdf.Rect(anchor[:4]), "mailto:" + anchor[4])
    for name, url in WORD_LINKS.items():
        w = next((w for w in line if w[4].lower() == name), None)
        if w is None:
            warn(f"header word {name!r} not found; link skipped")
        else:
            add_link(page, pymupdf.Rect(w[:4]), url)
    if not public and phone_rect:
        digits = "".join(re.findall(r"\d", " ".join(w[4] for w in phone_words)))
        plus = "+" if any(w[4].startswith("+") for w in phone_words) else ""
        add_link(page, phone_rect, "tel:" + plus + digits)

    doc.save(dst, garbage=4, deflate=True)
    doc.close()
    return band, groups


def uri_links(doc):
    return [lk["uri"] for p in doc for lk in p.get_links() if lk["kind"] == pymupdf.LINK_URI]


def body_words(doc, band):
    out = []
    for i, p in enumerate(doc):
        for w in p.get_text("words"):
            if i == 0 and band.y0 - 0.5 <= (w[1] + w[3]) / 2 <= band.y1 + 0.5:
                continue
            out.append((i, w[4], round(w[0], 1), round(w[1], 1), round(w[2], 1), round(w[3], 1)))
    return sorted(out)


def verify(src, master, public, band, groups):
    errs = []
    if not groups:
        errs.append("no phone digit groups were detected, so the redaction check is meaningless")
    with pymupdf.open(public) as pd:
        text = "".join(p.get_text() for p in pd)
        blob = text + " ".join(uri_links(pd))
        for g in groups:
            if g in blob:
                errs.append(f"public copy still contains phone digit group {g[:1]}***")
        if PUBLIC_PHONE_TEXT not in text:
            errs.append(f"public copy lacks {PUBLIC_PHONE_TEXT!r}")
        n = len(uri_links(pd))
        if n != 4:
            errs.append(f"public copy has {n} URI links, expected 4")
    with pymupdf.open(master) as md:
        n = len(uri_links(md))
        if n != 5:
            errs.append(f"master has {n} URI links, expected 5")
    with pymupdf.open(src) as sd:
        ref = body_words(sd, band)
    for label, path in (("master", master), ("public", public)):
        with pymupdf.open(path) as d:
            if body_words(d, band) != ref:
                errs.append(f"{label}: non-header text differs from the input")
    return errs


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("input")
    ap.add_argument("--master", required=True)
    ap.add_argument("--public", required=True)
    a = ap.parse_args()
    if len({a.input, a.master, a.public}) != 3:
        sys.exit("ERROR: input, master and public must be three different paths")
    # Build into temp files beside the targets; only move into place once verified.
    tmps = []
    for target in (a.master, a.public):
        fd, tmp = tempfile.mkstemp(suffix=".pdf", prefix=".resume_pdf_",
                                   dir=os.path.dirname(os.path.abspath(target)))
        os.close(fd)
        tmps.append(tmp)
    try:
        band, groups = build(a.input, tmps[0], public=False)
        build(a.input, tmps[1], public=True)
        errs = verify(a.input, tmps[0], tmps[1], band, groups)
        if errs:
            for e in errs:
                print(f"FAIL: {e}", file=sys.stderr)
            sys.exit(1)
        os.replace(tmps[0], a.master)
        os.replace(tmps[1], a.public)
    finally:
        for t in tmps:
            if os.path.exists(t):
                os.remove(t)
    print("OK: public has no phone digits, 4/5 links (public/master), body text unchanged")


if __name__ == "__main__":
    main()
