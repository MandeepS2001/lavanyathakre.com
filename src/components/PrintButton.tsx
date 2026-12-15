"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print cursor-pointer rounded-full bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-rose"
    >
      Save as PDF ↓
    </button>
  );
}
