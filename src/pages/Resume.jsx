import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import {
  FiDownload,
  FiArrowLeft,
  FiExternalLink,
  FiZoomIn,
  FiZoomOut,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

const pdfUrl = "/Resume.pdf";
const pdfFile = { url: pdfUrl };

export default function Resume() {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const update = () => setContainerWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };

  const zoomIn = () => setScale((s) => Math.min(s + 0.2, 2.5));
  const zoomOut = () => setScale((s) => Math.max(s - 0.2, 0.5));
  const prev = () => setPageNumber((p) => Math.max(1, p - 1));
  const next = () => setPageNumber((p) => Math.min(numPages || 1, p + 1));

  const pageWidth = containerWidth
    ? Math.min(containerWidth - 32, 900) * scale
    : undefined;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-neutral-950/70 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-neutral-300 hover:text-white transition"
          >
            <FiArrowLeft className="text-base" />
            <span className="hidden sm:inline">Back to portfolio</span>
          </Link>

          <div className="text-center flex-1 sm:flex-none">
            <h1 className="text-base sm:text-lg font-semibold tracking-tight">
              Vanshita Roopchandani
            </h1>
            <p className="text-[11px] sm:text-xs text-neutral-400 uppercase tracking-widest">
              Résumé · {new Date().getFullYear()}
            </p>
          </div>

          <a
            href={pdfUrl}
            download="Vanshita-Roopchandani-Resume.pdf"
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white text-neutral-900 text-sm font-medium hover:bg-neutral-200 transition shadow-lg shadow-white/10"
          >
            <FiDownload />
            <span className="hidden sm:inline">Download</span>
          </a>
        </div>
      </header>

      {/* Main */}
      <main
        ref={containerRef}
        className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
      >
        <div className="relative">
          {/* Glow */}
          <div
            aria-hidden
            className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-fuchsia-500/20 to-amber-400/20 blur-3xl rounded-3xl opacity-60"
          />

          <div className="relative flex justify-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-white">
              <Document
                file={pdfFile}
                onLoadSuccess={onLoadSuccess}
                loading={
                  <div className="w-full h-[70vh] flex items-center justify-center text-neutral-500">
                    Loading résumé…
                  </div>
                }
                error={
                  <div className="w-full h-[70vh] flex items-center justify-center text-neutral-500 p-6 text-center">
                    Couldn't load the PDF.{" "}
                    <a
                      href={pdfUrl}
                      className="underline ml-1"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open directly
                    </a>
                    .
                  </div>
                }
              >
                <Page
                  pageNumber={pageNumber}
                  width={pageWidth}
                  renderAnnotationLayer={false}
                  renderTextLayer={false}
                />
              </Document>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        {numPages && (
          <div className="mt-6 flex items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={prev}
              disabled={pageNumber <= 1}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Previous page"
            >
              <FiChevronLeft />
            </button>

            <span className="text-xs sm:text-sm text-neutral-300 tabular-nums min-w-[72px] text-center">
              Page {pageNumber} / {numPages}
            </span>

            <button
              onClick={next}
              disabled={pageNumber >= numPages}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Next page"
            >
              <FiChevronRight />
            </button>

            <div className="w-px h-6 bg-white/10 mx-1 sm:mx-2" />

            <button
              onClick={zoomOut}
              disabled={scale <= 0.5}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Zoom out"
            >
              <FiZoomOut />
            </button>

            <span className="text-xs sm:text-sm text-neutral-300 tabular-nums min-w-[48px] text-center">
              {Math.round(scale * 100)}%
            </span>

            <button
              onClick={zoomIn}
              disabled={scale >= 2.5}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Zoom in"
            >
              <FiZoomIn />
            </button>
          </div>
        )}

        <p className="text-center text-xs text-neutral-500 mt-6">
          Having trouble viewing?{" "}
          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="text-neutral-300 hover:text-white underline inline-flex items-center gap-1"
          >
            Open the PDF in a new tab <FiExternalLink className="text-[10px]" />
          </a>
        </p>
      </main>
    </div>
  );
}
