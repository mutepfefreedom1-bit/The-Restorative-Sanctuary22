import { jsPDF } from "jspdf";

interface PDFContent {
  title: string;
  subtitle: string;
  readingTime: string;
  introduction: string;
  paragraphs: string[];
  pathwayTitle?: string;
  pathwayContent?: string[];
}

export function generatePillarPDF(pillarKey: string, data: PDFContent) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const margin = 20; // Margin from page edges in mm
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxContentWidth = pageWidth - (margin * 2);

  let y = 30; // Current vertical position in mm
  let currentPage = 1;

  // Add header to each page
  const drawHeader = (pageNum: number) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(112, 128, 144); // Slate grey
    doc.text("FREEDOM MUTEPFE  •  THE RESTORATIVE SANCTUARY", margin, 12);
    
    // Header divider line
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.line(margin, 15, pageWidth - margin, 15);
  };

  // Add footer to each page
  const drawFooter = (pageNum: number, totalPagesPlaceholder: string) => {
    // Footer divider line
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15);

    // Copyright info
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("© 2026 FREEDOM MUTEPFE  •  ALL RIGHTS RESERVED", margin, pageHeight - 10);
    
    // Page count
    const pageStr = `Page ${pageNum} of ${totalPagesPlaceholder}`;
    doc.text(pageStr, pageWidth - margin - doc.getTextWidth(pageStr), pageHeight - 10);
  };

  // Helper custom function to write paragraphs and handle automatic page splits
  const writeTextParagraph = (
    text: string, 
    fontSize = 10, 
    fontStyle = "normal", 
    color = [51, 65, 85], // Slate 700
    spacingAfter = 6
  ) => {
    doc.setFont("helvetica", fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    // Split text into lines that fit the page width
    const lines = doc.splitTextToSize(text, maxContentWidth);
    const lineHeightInMm = fontSize * 0.42; // convert pt to approximate mm with comfortable line-spacing (approx 1.2x)
    const blockHeight = lines.length * lineHeightInMm;

    // If writing this block would exceed page limit, create a new page
    if (y + blockHeight > pageHeight - 20) {
      doc.addPage();
      currentPage++;
      drawHeader(currentPage);
      y = 25; // Reset vertical position on new page
      // Re-apply styles on new page
      doc.setFont("helvetica", fontStyle);
      doc.setFontSize(fontSize);
      doc.setTextColor(color[0], color[1], color[2]);
    }

    // Output lines line by line so they are spread nicely
    lines.forEach((line: string) => {
      doc.text(line, margin, y);
      y += lineHeightInMm;
    });

    y += spacingAfter; // gap after paragraph block
  };

  // Initialize first page header
  drawHeader(currentPage);

  // 1. Core Title & Subtitle block
  writeTextParagraph(data.title.toUpperCase(), 18, "bold", [15, 23, 42], 1); // Slate 900
  writeTextParagraph(data.subtitle, 11, "italic", [99, 102, 241], 6); // Indigo 500

  // 2. Metadata / Badge Box
  const badgeBoxHeight = 12;
  // If box doesn't fit on page, push to next
  if (y + badgeBoxHeight > pageHeight - 20) {
    doc.addPage();
    currentPage++;
    drawHeader(currentPage);
    y = 25;
  }
  doc.setFillColor(248, 250, 252); // Slate 50
  doc.setDrawColor(226, 232, 240); // Slate 200
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, y, maxContentWidth, badgeBoxHeight, 2, 2, "FD");
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105); // Slate 600
  doc.text(`READING TIME: ${data.readingTime.toUpperCase()}`, margin + 5, y + 7.5);
  
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 116, 139); // Slate 500
  const badgeRightText = "TRAUMA-INFORMED RECORD / CLINICAL SOMATIC WORKSHEET";
  const textWidth = doc.getTextWidth(badgeRightText);
  doc.text(badgeRightText, pageWidth - margin - 5 - textWidth, y + 7.5);
  
  y += badgeBoxHeight + 10;

  // 3. Introduction
  writeTextParagraph("INTRODUCTION & INTENTION", 12, "bold", [15, 23, 42], 3);
  writeTextParagraph(data.introduction, 10, "normal", [71, 85, 105], 10); // Slate 600

  // 4. Practical Core Principles / Paragraphs
  writeTextParagraph("CLINICAL PRINCIPLES & GUIDELINES", 12, "bold", [15, 23, 42], 4);
  
  data.paragraphs.forEach((paragraph, idx) => {
    // Add subtitle for each paragraph section
    writeTextParagraph(`GUIDELINE 0${idx + 1}`, 9, "bold", [99, 102, 241], 1.5);
    writeTextParagraph(paragraph, 10, "normal", [71, 85, 105], 8);
  });

  // 5. Pathway Flow list if provided
  if (data.pathwayTitle && data.pathwayContent && data.pathwayContent.length > 0) {
    writeTextParagraph(data.pathwayTitle.toUpperCase(), 12, "bold", [15, 23, 42], 4);
    
    data.pathwayContent.forEach((step, idx) => {
      const stepIndex = idx + 1;
      const stepText = typeof step === 'string' ? step : '';
      
      // Look for first colon separator representing step label and description
      const colonIndex = stepText.indexOf(':');
      if (colonIndex !== -1) {
        const titleStr = `Step 0${stepIndex}: ` + stepText.substring(0, colonIndex).trim() + ":";
        const descStr = stepText.substring(colonIndex + 1).trim();
        
        writeTextParagraph(titleStr, 9.5, "bold", [15, 23, 42], 1);
        writeTextParagraph(descStr, 9.5, "normal", [71, 85, 105], 4.5);
      } else {
        writeTextParagraph(`Step 0${stepIndex}: ` + stepText, 9.5, "normal", [71, 85, 105], 4.5);
      }
    });
  }

  // 6. Clinical Sanctuary Quote Box
  const quoteText = `"We do not heal by forcing ourselves into perfection; we heal by holding our vulnerability with complete, restorative grace."`;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9.5);
  const quoteSplitLines = doc.splitTextToSize(quoteText, maxContentWidth - 10);
  const quoteBoxHeight = (quoteSplitLines.length * 4.5) + 8;

  if (y + quoteBoxHeight > pageHeight - 20) {
    doc.addPage();
    currentPage++;
    drawHeader(currentPage);
    y = 25;
  }

  // Draw light golden/cream quote container
  doc.setFillColor(252, 251, 247); // Cool Cream bg
  doc.setDrawColor(217, 212, 198); // Warm boundary line
  doc.setLineWidth(0.2);
  doc.roundedRect(margin, y, maxContentWidth, quoteBoxHeight, 2, 2, "FD");

  doc.setFont("helvetica", "italic");
  doc.setTextColor(115, 115, 115);
  let quoteY = y + 6;
  quoteSplitLines.forEach((qLine: string) => {
    doc.text(qLine, margin + 5, quoteY);
    quoteY += 4.5;
  });

  // Assign page footers across all generated pages
  const totalPageCount = currentPage;
  for (let pageNum = 1; pageNum <= totalPageCount; pageNum++) {
    doc.setPage(pageNum);
    drawFooter(pageNum, String(totalPageCount));
  }

  // Save/Download the PDF with an elegant naming pattern
  const sanitizedTitle = data.title.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  doc.save(`Freedom_Mutepfe_${pillarKey}_${sanitizedTitle}.pdf`);
}
