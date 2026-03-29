const fs = require('fs');
const PDFDocument = require('pdfkit');
const xlsx = require('xlsx');
const path = require('path');

const sampleDir = path.join(__dirname, '../sample_data');
if (!fs.existsSync(sampleDir)) fs.mkdirSync(sampleDir);

// 1. Create PDF
const doc = new PDFDocument();
doc.pipe(fs.createWriteStream(path.join(sampleDir, 'record1.pdf')));
doc.fontSize(16).text('Police Department - Incident Report', { align: 'center' });
doc.moveDown();
doc.fontSize(12).text(`Name: John Doe\nDate: 15/09/2025\nCase Type: Theft\nLocation: Main Market, 5th Avenue\nRemarks: Suspect was caught on CCTV camera stealing electronics from the store. Property recovered. Witness statement attached.`);
doc.end();

// 2. Create Excel
const excelData = [
  { Name: 'Jane Smith', Date: '2025-10-02', 'Case Type': 'Fraud', Location: 'Online', Remarks: 'Phishing attack reported by the victim. Lost 500 dollars. Investigation ongoing.' }
];
const ws = xlsx.utils.json_to_sheet(excelData);
const wb = xlsx.utils.book_new();
xlsx.utils.book_append_sheet(wb, ws, 'Records');
xlsx.writeFile(wb, path.join(sampleDir, 'record3.xlsx'));

// 3. Create Text Note
fs.writeFileSync(path.join(sampleDir, 'record4_note.txt'), "Suspect: Robert Johnson\nDate: 01/11/2025\nIncident: Vandalism\nPlace: Central Park South\nDetails: Graffiti on the park monument. Suspect detained holding spray cans.");

console.log("Sample data generated successfully.");
