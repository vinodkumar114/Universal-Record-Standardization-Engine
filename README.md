# Universal Record Standardization Engine (URSE)

An AI-powered web platform designed to ingest chaotic police records across formats (PDF, Image, Excel, Text) and automatically extract, normalize, and export structured data. Built specifically for Hackathon demonstration.

## Features
- **Premium User Interface:** Responsive, beautiful UI with drag-and-drop capabilities, animations, and clean table output.
- **Multimodal AI Ingestion:** Seamlessly upload and process `.pdf`, `.png`, `.jpg`, `.xlsx`, and `.txt` files.
- **Data Normalization Engine:** Simulated AI backend uses robust OCR (Tesseract.js) and parsing capabilities (`pdf-parse`, `xlsx`) to identify and normalize key entities (`Name`, `Date`, `Case Type`, `Location`, `Remarks`).
- **Export Data:** Processed records can be downloaded in seconds as `.csv` or `.pdf` reports.

## Getting Started

### Prerequisites
- Node.js installed

### 1. Build and Run the Backend
The robust AI processing API server handles file extraction and OCR.
```bash
cd backend
npm install
npm run start
# Or use: node server.js
```
The server will start on `http://localhost:5000`

### 2. Build and Run the Frontend
The premium React dashboard application.
```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:5173`. Open this URL in your browser.

## Sample Execution
Test the system with the auto-generated sample data located in the `sample_data/` folder:
1. `record1.pdf` - A traditional typed PDF incident report.
2. `record3.xlsx` - An excel file containing spreadsheet data from a different department.
3. `record4_note.txt` - A quick text note.

*(Note: Try taking a picture of a handwritten note with your phone and uploading it to see the Image OCR via Tesseract.js in action!)*

## Technology Stack
- **Frontend:** React.js, Vite, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express, Multer
- **Parsing/AI Simulation:** Tesseract.js (OCR), pdf-parse, xlsx

## Presentation Material
Check the `presentation.md` file located at the project root for the abstract and slide content for your Hackathon pitch!
