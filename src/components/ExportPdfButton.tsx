"use client";

import { FileDown } from "lucide-react";

export default function ExportPdfButton({ label, fileName }: { label: string; fileName: string }) {
  const handleExport = () => {
    // The browser uses the document title as the default PDF file name.
    const originalTitle = document.title;
    document.title = fileName;
    window.addEventListener("afterprint", () => { document.title = originalTitle; }, { once: true });
    window.print();
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      aria-label={label}
      title={label}
      className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full border-2 border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
    >
      <FileDown className="w-4 h-4" />
    </button>
  );
}
