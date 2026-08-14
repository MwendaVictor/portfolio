import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import { personal, siteUrl, experience, education, certifications, skills, projects } from "../src/data/content";

// Two-column, one-page, ATS-friendly resume.
// ATS note: most simple text extractors read a PDF's content stream in draw
// order, not visual position. So the whole sidebar is drawn top-to-bottom
// first, then the whole main column — keeping each column's text contiguous
// and in a sane reading order, rather than interleaving line-by-line.

const OUT_PATH = path.join(process.cwd(), "public", "resume.pdf");

const INK = "#111827";
const MUTED = "#4b5563";
const BLUE = "#1d4ed8";
const GREEN = "#15803d";
const SIDEBAR_BG = "#f1f5f9";
const SIDEBAR_TEXT = "#1f2937";
const SIDEBAR_MUTED = "#52606d";

const PAGE_W = 595.28;
const PAGE_H = 841.89;

const SIDEBAR_W = 196;
const SIDEBAR_PAD = 22;
const SIDEBAR_TEXT_W = SIDEBAR_W - SIDEBAR_PAD * 2;

const MAIN_X = SIDEBAR_W + 26;
const MAIN_TOP = 34;
const MAIN_W = PAGE_W - MAIN_X - 36;
const BOTTOM_MARGIN = 30;

function generate() {
  const doc = new PDFDocument({ size: "A4", margins: { top: 0, bottom: 0, left: 0, right: 0 }, bufferPages: true });
  doc.pipe(fs.createWriteStream(OUT_PATH));

  let pageOverflowed = false;
  doc.on("pageAdded", () => {
    pageOverflowed = true;
  });

  // Sidebar background (full-bleed rectangle — a shape, not text, so it doesn't affect ATS extraction)
  doc.rect(0, 0, SIDEBAR_W, PAGE_H).fill(SIDEBAR_BG);

  drawSidebar(doc);
  drawMainColumn(doc);

  doc.end();

  doc.on("end", () => {
    if (pageOverflowed) {
      console.warn(
        "[generate-resume] WARNING: content overflowed onto a second page. Trim content or reduce font sizes."
      );
    }
    console.log(`Resume PDF generated at ${OUT_PATH}`);
  });
}

function drawSidebar(doc: PDFKit.PDFDocument) {
  let y = 30;
  const x = SIDEBAR_PAD;

  y = sidebarHeading(doc, "Contact", x, y);
  const contactLines = [personal.email, personal.phone, personal.location, siteUrl.replace(/^https?:\/\//, "")];
  contactLines.forEach((line) => {
    doc.font("Helvetica").fontSize(8.3).fillColor(SIDEBAR_TEXT).text(line, x, y, { width: SIDEBAR_TEXT_W, lineGap: 1 });
    y = doc.y + 4;
  });
  y += 8;

  y = sidebarHeading(doc, "Technical Skills", x, y);
  (Object.keys(skills) as (keyof typeof skills)[]).forEach((category) => {
    const label = category[0].toUpperCase() + category.slice(1);
    doc.font("Helvetica-Bold").fontSize(8.3).fillColor(SIDEBAR_TEXT).text(label, x, y, { width: SIDEBAR_TEXT_W });
    y = doc.y + 1;
    doc
      .font("Helvetica")
      .fontSize(8.1)
      .fillColor(SIDEBAR_MUTED)
      .text(skills[category].map((s) => s.name).join(", "), x, y, { width: SIDEBAR_TEXT_W, lineGap: 1 });
    y = doc.y + 7;
  });
  y += 4;

  y = sidebarHeading(doc, "Education", x, y);
  education.forEach((item) => {
    doc.font("Helvetica-Bold").fontSize(8.3).fillColor(SIDEBAR_TEXT).text(item.degree, x, y, { width: SIDEBAR_TEXT_W });
    y = doc.y + 1;
    doc.font("Helvetica").fontSize(8).fillColor(SIDEBAR_MUTED).text(item.school, x, y, { width: SIDEBAR_TEXT_W });
    y = doc.y + 1;
    doc
      .font("Helvetica")
      .fontSize(7.7)
      .fillColor(SIDEBAR_MUTED)
      .text(`${item.period} — ${item.detail}`, x, y, { width: SIDEBAR_TEXT_W, lineGap: 1 });
    y = doc.y + 8;
  });

  y = sidebarHeading(doc, "Certifications", x, y);
  certifications.forEach((cert) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(8)
      .fillColor(SIDEBAR_TEXT)
      .text(cert.name, x, y, { width: SIDEBAR_TEXT_W, lineGap: 1 });
    y = doc.y + 1;
    doc.font("Helvetica").fontSize(7.7).fillColor(SIDEBAR_MUTED).text(cert.issuer, x, y, { width: SIDEBAR_TEXT_W });
    y = doc.y + 7;
  });
}

function sidebarHeading(doc: PDFKit.PDFDocument, title: string, x: number, y: number) {
  doc
    .font("Helvetica-Bold")
    .fontSize(9.5)
    .fillColor(BLUE)
    .text(title.toUpperCase(), x, y, { width: SIDEBAR_TEXT_W, characterSpacing: 0.4 });
  const lineY = doc.y + 3;
  doc.moveTo(x, lineY).lineTo(x + SIDEBAR_TEXT_W, lineY).strokeColor(BLUE).lineWidth(0.75).stroke();
  return lineY + 8;
}

function drawMainColumn(doc: PDFKit.PDFDocument) {
  let y = MAIN_TOP;
  const x = MAIN_X;

  doc.font("Helvetica-Bold").fontSize(21).fillColor(INK).text(personal.name, x, y, { width: MAIN_W });
  y = doc.y + 2;
  doc.font("Helvetica").fontSize(11.5).fillColor(BLUE).text(personal.title, x, y, { width: MAIN_W });
  y = doc.y + 10;

  y = mainHeading(doc, "Professional Summary", x, y);
  doc.font("Helvetica").fontSize(8.8).fillColor(INK).text(personal.summary, x, y, { width: MAIN_W, lineGap: 1 });
  y = doc.y + 7;

  y = mainHeading(doc, "Experience", x, y);
  // Cap bullets per role to keep the resume to one page — the site's About
  // section still shows every bullet from content.ts in full.
  const MAX_BULLETS = 4;
  experience.forEach((item, i) => {
    doc.font("Helvetica-Bold").fontSize(9.1).fillColor(INK).text(`${item.role} — ${item.company}`, x, y, {
      width: MAIN_W,
      lineGap: 1,
    });
    y = doc.y + 1;
    doc.font("Helvetica-Oblique").fontSize(7.8).fillColor(MUTED).text(item.period, x, y, { width: MAIN_W });
    y = doc.y + 2;
    item.points.slice(0, MAX_BULLETS).forEach((point) => {
      doc.font("Helvetica").fontSize(8.1).fillColor(INK).text(`•  ${point}`, x + 8, y, {
        width: MAIN_W - 8,
        lineGap: 0.5,
      });
      y = doc.y + 1;
    });
    y += i === experience.length - 1 ? 0 : 4;
  });
  y += 7;

  y = mainHeading(doc, "Selected Projects", x, y);
  const resumeProjects = projects.slice(0, 2);
  resumeProjects.forEach((project, i) => {
    doc.font("Helvetica-Bold").fontSize(9).fillColor(INK).text(project.title, x, y, { width: MAIN_W });
    y = doc.y + 1;
    doc.font("Helvetica-Oblique").fontSize(7.7).fillColor(MUTED).text(project.tech.join(" · "), x, y, { width: MAIN_W });
    y = doc.y + 2;
    doc.font("Helvetica").fontSize(8.2).fillColor(INK).text(project.description, x, y, { width: MAIN_W, lineGap: 0.5 });
    y = doc.y + 1;
    if (project.highlight) {
      doc.font("Helvetica-Bold").fontSize(7.8).fillColor(GREEN).text(project.highlight, x, y, { width: MAIN_W });
      y = doc.y;
    }
    y += i === resumeProjects.length - 1 ? 0 : 5;
  });

  const bottom = y;
  if (bottom > PAGE_H - BOTTOM_MARGIN) {
    console.warn(
      `[generate-resume] WARNING: main column content ends at y=${Math.round(bottom)}, page usable height is ${
        PAGE_H - BOTTOM_MARGIN
      }. Content may be tight or overflowing — check the output PDF.`
    );
  }
}

function mainHeading(doc: PDFKit.PDFDocument, title: string, x: number, y: number) {
  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor(BLUE)
    .text(title.toUpperCase(), x, y, { width: MAIN_W, characterSpacing: 0.4 });
  const lineY = doc.y + 3;
  doc.moveTo(x, lineY).lineTo(x + MAIN_W, lineY).strokeColor(GREEN).lineWidth(1).stroke();
  return lineY + 8;
}

generate();
