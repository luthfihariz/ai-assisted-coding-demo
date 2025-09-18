# Product CSV Import - Product Requirements Document

## Overview
This document outlines the requirements for implementing a CSV import feature that allows users to bulk import products into the system via CSV file upload.

## Goals
- Enable bulk product import via CSV files
- Support large files (up to 1 million rows)
- Provide drag-and-drop interface
- Handle errors gracefully

## User Stories
- As an admin, I want to import products from a CSV file so that I can quickly populate the product catalog
- As an admin, I want to see import progress and clear error messages

## Requirements

### 1. CSV Format
The CSV file must follow this format:
```csv
imageUrl,name,status,price
https://example.com/image1.jpg,Product Name 1,available,29.99
https://example.com/image2.jpg,Product Name 2,disabled,49.99
```

**Columns:**
- `imageUrl`: URL to product image
- `name`: Product name
- `status`: "available" or "disabled"
- `price`: Product price (decimal)

### 2. File Upload
- Import button placed next to the "Add Product" button on the Products page
- Clicking the import button opens a dialog with drag and drop interface
- Support CSV files only, one CSV per upload
- Maximum file size: 100MB
- Maximum rows: 1,000,000

### 3. Import Process
- Validate CSV format and data before import
- Process files in chunks to handle large files
- Show progress indicator during import
- Stop immediately if any validation error is found

### 4. Error Handling
- If any row has invalid data, fail the entire import
- Display clear error message showing which row caused the failure
- No partial imports - all rows must be valid to proceed
- Show specific error details (row number, column, and issue)

### 5. Performance
- Handle up to 1 million rows without blocking UI
- Process files in background
- Stream processing to avoid memory issues

## Acceptance Criteria
- [ ] User can drag and drop CSV files
- [ ] System validates CSV format before processing
- [ ] Import fails completely if any row has invalid data
- [ ] Error message clearly shows which row and what caused the failure
- [ ] Progress is shown during import
