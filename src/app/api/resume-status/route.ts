import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const pdfPath = path.join(process.cwd(), 'public', 'resume', 'Aayush_Tyagi_Resume.pdf');
  const exists = fs.existsSync(pdfPath);
  return NextResponse.json({
    hasPdf: exists,
    pdfUrl: exists ? '/resume/Aayush_Tyagi_Resume.pdf' : null,
    printableUrl: '/resume',
  });
}
