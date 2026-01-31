import React, { useRef } from "react";
import Tempone from "./templateone";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function TemplateOneContainer({ data }) {
  const resumeRef = useRef();

  // Function to download PDF
  const handleDownloadPDF = () => {
    const input = resumeRef.current;
    if (!input) return;

    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("resume.pdf");
    });
  };

  return (
    <div className="p-6">
      {/* Buttons */}
      <div className="flex justify-end mb-4 gap-4">
        <button
          onClick={handleDownloadPDF}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Download as PDF
        </button>
      </div>

      {/* Resume Preview */}
      <div ref={resumeRef}>
        <Tempone data={data} />
      </div>
    </div>
  );
}
