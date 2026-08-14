import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import {
  personal,
  experience,
  education,
  certifications,
  skills,
  projects,
  achievements,
} from "../src/data/content";

const OUT_PATH = path.join(process.cwd(), "public", "resume.pdf");

const NAVY = "#05070f";
const BLUE = "#3b82f6";
const GREEN = "#22c55e";
const MUTED = "#4b5563";
const INK = "#111827";

function generate() {
  const doc = new PDFDocument({ size: "A4", margins: { top: 50, bottom: 50, left: 56, right: 56 } });
  doc.pipe(fs.createWriteStream(OUT_PATH));

  // Header
  doc.rect(0, 0, doc.page.width, 110).fill(NAVY);
  doc
    .fillColor("#ffffff")
    .font("Helvetica-Bold")
    .fontSize(26)
    .text(personal.name, 56, 32);
  doc
    .fillColor(BLUE)
    .font("Helvetica")
    .fontSize(13)
    .text(personal.title, 56, 64);
  doc
    .fillColor("#cbd5e1")
    .fontSize(9)
    .text(
      `${personal.email}   |   ${personal.phone}   |   ${personal.location}`,
      56,
      86
    );

  doc.moveDown(4);
  doc.y = 130;

  section(doc, "Professional Summary");
  doc.fillColor(INK).font("Helvetica").fontSize(10).text(personal.summary, { align: "left", lineGap: 3 });
  doc.moveDown(1);

  section(doc, "Experience");
  experience.forEach((item) => {
    doc.font("Helvetica-Bold").fontSize(11).fillColor(INK).text(`${item.role} — ${item.company}`);
    doc.font("Helvetica").fontSize(9).fillColor(MUTED).text(item.period);
    doc.moveDown(0.3);
    item.points.forEach((point) => {
      doc.font("Helvetica").fontSize(10).fillColor(INK).text(`•  ${point}`, { indent: 10, lineGap: 2 });
    });
    doc.moveDown(0.8);
  });

  section(doc, "Education");
  education.forEach((item) => {
    doc.font("Helvetica-Bold").fontSize(11).fillColor(INK).text(`${item.degree} — ${item.school}`);
    doc.font("Helvetica").fontSize(9).fillColor(MUTED).text(`${item.period}  |  ${item.detail}`);
    doc.moveDown(0.6);
  });

  section(doc, "Certifications");
  certifications.forEach((cert) => {
    doc.font("Helvetica").fontSize(10).fillColor(INK).text(`•  ${cert.name} — ${cert.issuer}`, { lineGap: 2 });
  });
  doc.moveDown(1);

  section(doc, "Technical Skills");
  (Object.keys(skills) as (keyof typeof skills)[]).forEach((category) => {
    const label = category[0].toUpperCase() + category.slice(1);
    doc.font("Helvetica-Bold").fontSize(10).fillColor(BLUE).text(`${label}: `, { continued: true });
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(INK)
      .text(skills[category].map((s) => s.name).join(", "));
    doc.moveDown(0.4);
  });
  doc.moveDown(0.6);

  section(doc, "Selected Projects");
  projects.forEach((project) => {
    doc.font("Helvetica-Bold").fontSize(10.5).fillColor(INK).text(project.title);
    doc.font("Helvetica").fontSize(9.5).fillColor(MUTED).text(project.tech.join(" · "));
    doc.font("Helvetica").fontSize(10).fillColor(INK).text(project.description, { lineGap: 2 });
    if (project.highlight) {
      doc.font("Helvetica-Bold").fontSize(9.5).fillColor(GREEN).text(project.highlight);
    }
    doc.moveDown(0.6);
  });

  section(doc, "Achievements");
  achievements.forEach((item) => {
    doc.font("Helvetica-Bold").fontSize(10).fillColor(INK).text(`${item.title} (${item.year})`);
    doc.font("Helvetica").fontSize(9.5).fillColor(MUTED).text(item.description, { lineGap: 2 });
    doc.moveDown(0.5);
  });

  doc.end();
  console.log(`Resume PDF generated at ${OUT_PATH}`);
}

function section(doc: PDFKit.PDFDocument, title: string) {
  if (doc.y > doc.page.height - 100) doc.addPage();
  doc.moveDown(0.5);
  doc.font("Helvetica-Bold").fontSize(12.5).fillColor(BLUE).text(title.toUpperCase(), { characterSpacing: 0.5 });
  const lineY = doc.y + 2;
  doc.moveTo(56, lineY).lineTo(doc.page.width - 56, lineY).strokeColor(GREEN).lineWidth(1).stroke();
  doc.moveDown(0.6);
}

generate();
