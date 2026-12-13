"""Build public document derivatives from privately supplied originals."""

from pathlib import Path
from shutil import copyfile
import sys

import pymupdf as pdf
from PIL import Image


def publish_application(original, public):
    with pdf.open(original) as source:
        cover = source[0]
        excerpt = pdf.Rect(35, 39, 560, 270)
        text = cover.get_textbox(excerpt)
        for value in ("IN202641065384 A1", "05-06-2026", "24-05-2026", "23/2026", "Multi-hazard"):
            assert value in text
        assert "(71)" not in text and "(72)" not in text
        pixels = cover.get_pixmap(matrix=pdf.Matrix(2, 2), clip=excerpt)
        evidence = public / "evidence"
        evidence.mkdir(exist_ok=True)
        Image.frombytes("RGB", (pixels.width, pixels.height), pixels.samples).save(
            evidence / "publication-excerpt.webp", quality=87, method=6,
        )
        with pdf.open() as record:
            page = record.new_page(width=595, height=842)
            ink = (0.14, 0.15, 0.14)
            forest = (0.19, 0.30, 0.25)
            page.insert_text((48, 59), "RESEARCH / PUBLICATION RECORD", fontsize=11, color=forest)
            page.insert_textbox(
                (48, 82, 545, 160), "Multi-Hazard Prediction System\nUsing Adaptive Terrain Graph",
                fontsize=26, fontname="tiro", color=ink,
            )
            page.draw_line((48, 167), (547, 167), color=forest, width=.8)
            facts = (
                "Published Indian patent application",
                "Publication IN202641065384 A1  |  Application 202641065384",
                "Filed May 24, 2026  |  Published June 5, 2026  |  Journal 23/2026",
                "Applicant: Vellore Institute of Technology",
                "Yalamarthi Srikar is one of the five named inventors.",
                "Current examination and grant status have not been verified.",
            )
            for index, line in enumerate(facts):
                page.insert_text((48, 193 + index * 21), line, fontsize=11, color=ink)
            page.insert_text((48, 341), "Selected excerpt from the supplied publication cover", fontsize=11, color=forest)
            page.insert_image((48, 359, 547, 579), pixmap=pixels)
            page.draw_rect((48, 359, 547, 579), color=forest, width=.45)
            page.insert_textbox(
                (48, 604, 547, 680),
                "Public-safe portfolio excerpt. The source excerpt reproduces the publication heading and title. "
                "The complete specification and address fields are excluded from this copy.",
                fontsize=11, color=ink,
            )
            page.insert_text((48, 674), "Indian Patent Office journal, PDF page 882", fontsize=11, color=forest)
            page.insert_link({"kind": pdf.LINK_URI, "from": pdf.Rect(48, 661, 230, 679),
                              "uri": "https://search.ipindia.gov.in/IPOJournal/Journal/ViewJournal?FileName=ipo-docs%5CIPIndia_Docs%5CPAT%5C2026%5C23_2026%5COfficial%20Journal%20%2823-2026%29%2005.06.2026%29%201st%20part.pdf#page=882"})
            record.set_metadata({"title": "IN202641065384 A1 - Public-safe publication record"})
            record.save(public / "multi-hazard.pdf", deflate=True, garbage=4)
    for name in ("multi hazard.pdf", "Multi-Hazard-Patent-Report.pdf"):
        copyfile(public / "multi-hazard.pdf", public / name)


def publish_resume(original, public):
    with pdf.open(original) as resume:
        page = resume[0]
        links = page.get_links()
        email = next(link for link in links if link.get("uri", "").startswith("mailto:"))
        bounds = page.search_for(email["uri"].removeprefix("mailto:"))
        assert len(bounds) == 1
        contact = bounds[0]
        page.add_redact_annot(pdf.Rect(contact.x1 + .2, contact.y0, page.rect.x1, contact.y1), fill=(1, 1, 1))
        for link in links:
            if "drive.google.com" in link.get("uri", ""):
                page.add_redact_annot(link["from"], fill=(1, 1, 1))
                page.delete_link(link)
        page.apply_redactions(images=0, graphics=0)
        # A redaction can remove an adjacent annotation if their rectangles overlap.
        if not any(link.get("uri") == email["uri"] for link in page.get_links()):
            page.insert_link({"kind": pdf.LINK_URI, "from": contact, "uri": email["uri"]})
        resume.set_metadata({"title": "Srikar Yalamarthi - Resume"})
        resume.del_xml_metadata()
        resume.save(public / "Srikar-Yalamarthi-Resume.pdf", deflate=True, garbage=4)


if __name__ == "__main__":
    application, resume, public = map(Path, sys.argv[1:])
    publish_application(application, public)
    if public.resolve() == Path("public").resolve():
        print("Keep the corrected Phase 12 resume. Use docs/phase-12/resume.py.")
    else:
        publish_resume(resume, public)
