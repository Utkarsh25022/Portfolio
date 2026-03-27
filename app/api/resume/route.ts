import { NextResponse } from "next/server";

export async function GET() {
  // Redirect to the PDF hosted on Vercel Blob
  const resumeUrl =
    "https://blobs.vusercontent.net/blob/Utkarsh_Kumar_SDE%20%281%29-GN97lGXkYxgEKpI2sHxUnKYKAdrwxT.pdf";

  try {
    const response = await fetch(resumeUrl);
    const pdfBuffer = await response.arrayBuffer();

    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Utkarsh_Kumar_Resume.pdf"',
      },
    });
  } catch {
    return NextResponse.redirect(resumeUrl);
  }
}
