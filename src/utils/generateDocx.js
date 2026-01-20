import { Document, Packer, Paragraph } from 'docx';
import { saveAs } from 'file-saver';

export async function generateDocx({ profession, skills, customSkill }) {
  const paragraphs = [
    new Paragraph({ text: `Профессия: ${profession}`, bold: true }),
    new Paragraph({ text: 'Навыки:' }),
    ...skills.map((skill) => new Paragraph(`- ${skill}`)),
  ];

  if (customSkill) {
    paragraphs.push(new Paragraph(`Дополнительно: ${customSkill}`));
  }

  const doc = new Document({
    sections: [{ children: paragraphs }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, 'profession.docx');
}
