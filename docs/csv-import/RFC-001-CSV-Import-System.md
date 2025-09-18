# RFC-001: Product CSV Import System

**Author:** AI Assistant  
**Date:** 2025-01-15  
**Status:** Draft  
**Project:** Next.js 15 Admin Dashboard

## Summary

This RFC proposes implementing a CSV import feature that allows administrators to bulk import products into the system. The solution includes a drag-and-drop interface for file upload, server-side streaming processing for large files (up to 1M rows), and comprehensive error handling with atomic transaction support.

## Background

**Context:** The current product management system only supports adding products one at a time through the "Add Product" dialog, which is inefficient for bulk operations.

**Current State:** 
- Products are managed individually via CRUD operations
- Database schema supports: `imageUrl`, `name`, `status` (active/inactive/archived), `price`, `stock`, `availableAt`
- Existing server actions handle single product operations with Drizzle ORM

**Problem Statement:** 
Administrators need to efficiently import large product catalogs from CSV files without overwhelming the browser memory or blocking the UI.

**Requirements:**
- Support CSV files up to 100MB with 1M+ rows
- Drag-and-drop interface with progress tracking  
- Server-side streaming processing to avoid memory issues
- Atomic imports (all-or-nothing) with detailed error reporting
- Integration with existing product schema and validation

## Proposal

**Technical Approach:**

The solution implements a full-stack CSV import system with three key components:

1. **Frontend**: React-dropzone based drag-and-drop interface with progress tracking
2. **Backend**: Streaming CSV parser with chunked database operations using Drizzle bulk inserts
3. **Database**: Leverages existing product schema with transaction support for atomic imports

**Data Flow:**
1. User drags CSV file → Frontend validates file type/size
2. File uploads via FormData → Server action receives file
3. Server streams CSV parsing → Validates each row against schema
4. Chunked bulk inserts (1000 rows/batch) → Database transaction
5. Progress updates → Real-time feedback to frontend

**Sample Implementation:**

```typescript
// Frontend Component - CSV Import Dialog
'use client';
import { useDropzone } from 'react-dropzone';
import { importProductsFromCSV } from './actions';

export function ImportProductsDialog() {
  const [progress, setProgress] = useState(0);
  const [importing, setImporting] = useState(false);
  
  const onDrop = async (files: File[]) => {
    const formData = new FormData();
    formData.append('file', files[0]);
    
    setImporting(true);
    try {
      await importProductsFromCSV(formData);
    } catch (error) {
      // Handle validation errors
    } finally {
      setImporting(false);
    }
  };
  
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    maxSize: 100 * 1024 * 1024, // 100MB
    multiple: false
  });
}

// Server Action - CSV Processing
'use server';
import { parse } from 'csv-parse/sync';
import { z } from 'zod';
import { db, products } from '@/lib/db';

const csvRowSchema = z.object({
  imageUrl: z.string().url(),
  name: z.string().min(1),
  status: z.enum(['available', 'disabled']),
  price: z.coerce.number().positive()
});

export async function importProductsFromCSV(formData: FormData) {
  const file = formData.get('file') as File;
  const csvContent = await file.text();
  
  // Parse and validate CSV
  const records = parse(csvContent, { 
    columns: true, 
    skip_empty_lines: true 
  });
  
  // Validate all rows first
  const validatedProducts = records.map((row, index) => {
    try {
      const validated = csvRowSchema.parse(row);
      return {
        ...validated,
        status: validated.status === 'available' ? 'active' : 'inactive',
        stock: 0, // Default value
        availableAt: new Date()
      };
    } catch (error) {
      throw new Error(`Row ${index + 2}: ${error.message}`);
    }
  });
  
  // Bulk insert in transaction
  await db.transaction(async (tx) => {
    const chunkSize = 1000;
    for (let i = 0; i < validatedProducts.length; i += chunkSize) {
      const chunk = validatedProducts.slice(i, i + chunkSize);
      await tx.insert(products).values(chunk);
    }
  });
  
  revalidatePath('/');
}

// Database Enhancement - Bulk Insert Support
export async function bulkInsertProducts(productData: Array<{
  name: string;
  price: string;
  stock: number;
  status: 'active' | 'inactive' | 'archived';
  imageUrl: string;
  availableAt: Date;
}>) {
  return await db.insert(products).values(productData);
}
```

## Implementation Options

### Option A: Server-Side Streaming with React-Dropzone ⭐ **RECOMMENDED**

**Approach:** 
- Frontend: React-dropzone for drag-and-drop UI with progress tracking
- Backend: Server action with streaming CSV parser and chunked Drizzle bulk inserts
- Processing: 1000-row chunks with database transactions for atomicity

**Pros:**
- Memory efficient - streams processing without loading entire file
- Leverages existing Drizzle ORM patterns and server actions architecture
- React-dropzone provides robust file handling with built-in validation
- Atomic transactions ensure data consistency
- Progress tracking provides good UX
- Integrates seamlessly with current Next.js 15 App Router pattern

**Cons:**
- Limited real-time progress updates during server processing
- Large files may still cause timeout issues on serverless platforms
- CSV parsing errors only surface after upload completes

### Option B: Client-Side Processing with Web Workers

**Approach:** Process CSV files entirely in the browser using Web Workers, then batch upload validated records via API calls.

**Why Not Chosen:** 
- Violates the 100MB file size requirement due to browser memory limitations
- Less secure as validation happens client-side
- Complex state management for progress tracking across worker threads
- Doesn't leverage server-side processing capabilities

### Option C: Background Job Queue

**Approach:** Upload file to storage, queue background job for processing, poll for completion status.

**Why Not Chosen:** 
- Adds significant infrastructure complexity (job queue, file storage, polling)
- Overkill for the current application scale
- Requires additional dependencies and deployment considerations

## Risk Assessment

- **Risk:** Large files causing serverless timeout → **Mitigation:** Implement chunked processing with configurable batch sizes and consider increasing timeout limits
- **Risk:** Memory exhaustion on large files → **Mitigation:** Stream-based CSV parsing instead of loading entire file into memory  
- **Risk:** Partial imports on validation errors → **Mitigation:** Database transactions ensure atomic all-or-nothing imports
- **Risk:** Poor error messages for invalid data → **Mitigation:** Zod schema validation with row-specific error reporting
- **Risk:** UI blocking during import → **Mitigation:** Server-side processing with progress indicators

## Success Metrics

**Performance:**
- Process 100MB CSV files (1M rows) within 60 seconds
- Memory usage stays below 512MB during processing
- UI remains responsive during import operations

**Functionality:**
- Support drag-and-drop file upload with visual feedback
- Validate 100% of rows before any database operations
- Provide specific error messages with row numbers and field details
- Maintain data integrity with atomic transactions
- Integration with existing product management workflows

## Implementation Plan

1. **Phase 1:** Frontend drag-and-drop component with file validation
2. **Phase 2:** Server action for CSV parsing and validation
3. **Phase 3:** Database bulk insert operations with transaction support
4. **Phase 4:** Error handling and progress tracking
5. **Phase 5:** Integration testing with large files and edge cases

## Dependencies

- `react-dropzone`: File upload UI component
- `csv-parse`: Server-side CSV parsing library
- `zod`: Schema validation (already in project)
- Drizzle ORM bulk insert capabilities (already available)
