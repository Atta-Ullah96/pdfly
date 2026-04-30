import jsPDF from "jspdf";

export async function convertToPDF(file: File): Promise<void> {
  const name = file.name.replace(/\.[^.]+$/, "") + ".pdf";

  if (file.type.startsWith("image/")) {
    await imageToPDF(file, name);
  } else if (file.name.endsWith(".docx")) {
    await docxToPDF(file, name);
  } else if (file.type === "text/plain") {
    await textToPDF(file, name);
  } else {
    throw new Error("Unsupported file type");
  }
}

async function imageToPDF(file: File, outputName: string): Promise<void> {
  const url = URL.createObjectURL(file);
  const img = new Image();

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = url;
  });

  const pdf = new jsPDF({
    orientation: img.width > img.height ? "landscape" : "portrait",
    unit: "px",
    format: [img.width, img.height],
  });

  pdf.addImage(img, file.type === "image/png" ? "PNG" : "JPEG", 0, 0, img.width, img.height);
  pdf.save(outputName);
  URL.revokeObjectURL(url);
}

async function textToPDF(file: File, outputName: string): Promise<void> {
  const text = await file.text();
  const pdf = new jsPDF({ unit: "mm", format: "a4" });

  const margin = 20;
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const maxWidth = pageWidth - margin * 2;
  const lineHeight = 7;
  let y = margin;

  pdf.setFont("courier", "normal");
  pdf.setFontSize(11);
  pdf.setTextColor(30, 30, 30);

  const lines = pdf.splitTextToSize(text, maxWidth) as string[];

  for (const line of lines) {
    if (y + lineHeight > pageHeight - margin) {
      pdf.addPage();
      y = margin;
    }
    pdf.text(line, margin, y);
    y += lineHeight;
  }

  pdf.save(outputName);
}

async function docxToPDF(file: File, outputName: string): Promise<void> {
  const arrayBuffer = await file.arrayBuffer();

  // docx-preview renders the full document structure — tables, images,
  // headings, lists, font styles — directly from the OOXML spec, which
  // is far more faithful than converting to HTML via mammoth.
  const { renderAsync } = await import("docx-preview");

  const host = document.createElement("div");
  host.style.cssText =
    "position:fixed;top:-9999px;left:-9999px;width:900px;background:#fff;";
  document.body.appendChild(host);

  try {
    await renderAsync(arrayBuffer, host, undefined, {
      inWrapper:    true,
      ignoreWidth:  false,
      ignoreHeight: false,
      useBase64URL: true,  // embed images as base64 so html2canvas can read them
      breakPages:   false,
    });

    // Wait for any web fonts declared by the document to finish loading
    await document.fonts.ready;
    // Extra tick to let images and deferred styles settle
    await new Promise<void>((r) => setTimeout(r, 150));

    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(host, {
      scale:           2,        // 2× for crisp text on retina / zoom
      useCORS:         true,
      allowTaint:      true,
      backgroundColor: "#ffffff",
    });

    const pdf    = new jsPDF({ unit: "px", format: "a4" });
    const pdfW   = pdf.internal.pageSize.getWidth();
    const pdfH   = pdf.internal.pageSize.getHeight();
    const ratio  = pdfW / canvas.width;

    let srcY      = 0;
    let remaining = canvas.height * ratio;

    while (remaining > 0) {
      const pageH = Math.min(pdfH, remaining);
      const slice = document.createElement("canvas");
      slice.width  = canvas.width;
      slice.height = Math.round(pageH / ratio);

      slice
        .getContext("2d")!
        .drawImage(
          canvas,
          0, Math.round(srcY / ratio), canvas.width, slice.height,
          0, 0,                        canvas.width, slice.height,
        );

      pdf.addImage(
        slice.toDataURL("image/jpeg", 0.95),
        "JPEG", 0, 0, pdfW, pageH,
      );

      remaining -= pdfH;
      srcY      += pdfH;
      if (remaining > 0) pdf.addPage();
    }

    pdf.save(outputName);
  } finally {
    document.body.removeChild(host);
  }
}
