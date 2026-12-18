# AI-Assisted Invoice Document Processing with OCR, LLM Extraction, and Validation

## Project Overview

AI-Assisted Invoice Document Processing is a web-based application designed to simplify invoice data extraction, validation, and management.

The system aims to extract important information from invoice documents using Optical Character Recognition (OCR) and Large Language Models (LLMs). The extracted information will be structured, validated, and presented to users for review before being stored in a database.

The application uses a React frontend and a Django REST Framework backend.

## Objectives

- Upload invoice documents in PDF and image formats.
- Extract text from invoices using OCR.
- Identify important invoice details using an LLM.
- Structure extracted information using a predefined schema.
- Validate extracted data and identify missing or incorrect information.
- Allow users to review and correct extracted details.
- Store verified invoice information in a database.
- Provide an administrative dashboard for invoice management.

## Technologies

### Currently Set Up

- Python 3.11
- Django 5.2
- Django REST Framework
- Django CORS Headers
- React
- Vite
- JavaScript
- HTML and CSS
- SQLite (initial development database)
- Git and GitHub

### Planned Technologies

- PyMuPDF – PDF document processing
- Tesseract OCR – Text extraction
- Large Language Models (LLMs) – AI-based information extraction
- Pydantic – Data validation
- MySQL – Database management

## Main Modules

1. Invoice Document Upload
2. OCR-Based Text Extraction
3. AI-Based Data Extraction
4. Data Validation and User Review
5. Database Management
6. Administrative Dashboard and Reports

## Development Progress

### Completed

- Python virtual environment setup.
- Django project and invoices application creation.
- Basic Django URL configuration.
- Django REST Framework API endpoint creation.
- CORS configuration for frontend-backend communication.
- React and Vite frontend setup.
- Invoice management dashboard interface.
- Invoice file selection interface.
- Client-side file type validation for PDF, JPG, JPEG, and PNG.
- Client-side file size validation with a 10 MB limit.
- Selected filename and file size display.
- Remove selected file functionality.
- Initial invoice review interface.
- Successful communication between React frontend and Django REST API.

### Planned

- Backend invoice file upload.
- PDF and image text extraction.
- Tesseract OCR integration.
- LLM-based invoice information extraction.
- Structured data handling using Pydantic.
- Invoice data validation.
- User review and correction of extracted information.
- MySQL database integration.
- Dashboard data integration and reporting.
- Testing and final deployment.

## Project Status

The project has completed its initial setup and frontend development stages.

The React frontend and Django REST Framework backend have been created and successfully connected. The invoice dashboard, file selection interface, basic file validation, and initial invoice review interface are implemented.

The next development stage focuses on implementing backend invoice upload functionality, followed by OCR-based text extraction and AI-assisted invoice data processing.

## Author

Malavika Subhash