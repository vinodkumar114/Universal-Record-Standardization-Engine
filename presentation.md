# Universal Record Standardization Engine
**AI-Powered Ingestion & Normalization for Police Records**

---

## The Problem
Police records arrive in countless formats:
- Typed PDF reports
- Handwritten notes field officers
- Excel sheets from other departments
- Plain text / Emails

Manually reading, re-typing, and standardizing this data is time-consuming and error-prone.

---

## The Solution: URSE
An AI-powered web platform that:
1. **Ingests** any file type via a simple drag-and-drop interface.
2. **Extracts** text using OCR and Document Parsing.
3. **Normalizes** the chaotic data into a clean, unified schema.
4. **Exports** structured insights instantly to CSV or PDF.

---

## Workflow Demonstration
### 1. Upload
User drags `record1.pdf`, `record2_handwritten.jpg`, or `record3.xlsx` into the Upload Zone.

### 2. Processing
The Backend routes the file:
- **Image/PDF**: Routed to Tesseract.js (OCR) and PDF-Parse.
- **Excel/Text**: Routed to XLSX parser or Native File Reader.
- The AI Engine extracts `Name`, `Date`, `Case Type`, `Location`, and `Remarks` using robust pattern recognition.

### 3. Output
The Dashboard populates immediately with the extracted data, cleanly formatted and ready for analysis.

---

## Technical Stack
- **Frontend**: React.js + Vite + Tailwind CSS (Premium UI, responsive)
- **Backend**: Node.js + Express + Multer for Multipart processing
- **AI Processing**: Tesseract.js, Regex-driven Normalization Engine
- **Export capabilities**: PapaParse (CSV), jsPDF (PDF)

---

## Next Steps & Scaling
- Integrating direct LLM API connections (OpenAI, Gemini) for complex narrative extraction.
- Automatic Multilingual Translation (Telugu/Hindi to English).
- Persistent Centralized PostgreSQL/MongoDB storage.
