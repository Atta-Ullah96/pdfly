"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { convertToPDF } from "@/lib/converter";

type FileStatus = "idle" | "converting" | "done" | "error";
type Theme = "dark" | "light";

interface FileItem {
  id: string;
  file: File;
  status: FileStatus;
  error?: string;
}

interface ThemeTokens {
  pageBg: string;
  pageColor: string;
  headerBg: string;
  headerBorder: string;
  logoColor: string;
  pillBorder: string;
  pillText: string;
  toggleBg: string;
  toggleBorder: string;
  toggleColor: string;
  accentText: string;
  subText: string;
  dropBg: string;
  dropBorder: string;
  dropActiveBg: string;
  dropActiveBorder: string;
  dropIconBg: string;
  dropIconBorder: string;
  dropIconColor: string;
  dropIconActiveColor: string;
  dropText: string;
  dropBrowse: string;
  dropBrowseActive: string;
  dropHint: string;
  extBg: string;
  extBorder: string;
  extColor: string;
  cardBg: string;
  cardBorder: string;
  cardDoneBg: string;
  cardDoneBorder: string;
  cardErrorBg: string;
  cardErrorBorder: string;
  fileNameColor: string;
  fileMetaColor: string;
  fileErrorColor: string;
  badges: {
    img: { background: string; color: string; border: string };
    doc: { background: string; color: string; border: string };
    txt: { background: string; color: string; border: string };
  };
  removeBg: string;
  removeBorder: string;
  removeColor: string;
  removeHoverColor: string;
  removeHoverBorder: string;
  spinnerColor: string;
  convertingText: string;
  doneBg: string;
  doneText: string;
  retryColor: string;
  convertAllShadow: string;
  formatCards: Array<{
    bg: string;
    border: string;
    extColor: string;
    labelColor: string;
    subColor: string;
  }>;
}

const DARK: ThemeTokens = {
  pageBg: "#0c0c0c",
  pageColor: "#ffffff",
  headerBg: "rgba(12,12,12,0.9)",
  headerBorder: "#1f1f1f",
  logoColor: "#ffffff",
  pillBorder: "#2a2a2a",
  pillText: "#666",
  toggleBg: "#1e1e1e",
  toggleBorder: "#2e2e2e",
  toggleColor: "#aaa",
  accentText: "#e8ff5a",
  subText: "#666",
  dropBg: "#111111",
  dropBorder: "#2e2e2e",
  dropActiveBg: "#141400",
  dropActiveBorder: "#e8ff5a",
  dropIconBg: "#1e1e1e",
  dropIconBorder: "#2e2e2e",
  dropIconColor: "#888",
  dropIconActiveColor: "#e8ff5a",
  dropText: "#aaa",
  dropBrowse: "#ffffff",
  dropBrowseActive: "#e8ff5a",
  dropHint: "#444",
  extBg: "#1a1a1a",
  extBorder: "#2a2a2a",
  extColor: "#555",
  cardBg: "#141414",
  cardBorder: "#222222",
  cardDoneBg: "#0a1a0d",
  cardDoneBorder: "#1a3a20",
  cardErrorBg: "#1a0a0a",
  cardErrorBorder: "#3a1a1a",
  fileNameColor: "#dddddd",
  fileMetaColor: "#555",
  fileErrorColor: "#f87171",
  badges: {
    img: { background: "#0a1e38", color: "#5aabff", border: "1px solid #1a4070" },
    doc: { background: "#18103a", color: "#a87dff", border: "1px solid #341a70" },
    txt: { background: "#0a1e14", color: "#40c870", border: "1px solid #1a4030" },
  },
  removeBg: "transparent",
  removeBorder: "#2a2a2a",
  removeColor: "#555",
  removeHoverColor: "#cccccc",
  removeHoverBorder: "#444",
  spinnerColor: "#e8ff5a",
  convertingText: "#b8cc48",
  doneBg: "#1a3a22",
  doneText: "#4ade80",
  retryColor: "#f87171",
  convertAllShadow: "0 4px 24px rgba(232,255,90,0.15)",
  formatCards: [
    { bg: "#0a1628", border: "#1a3a5c", extColor: "#5aabff", labelColor: "#cccccc", subColor: "#555" },
    { bg: "#130e20", border: "#2d1f4e", extColor: "#a87dff", labelColor: "#cccccc", subColor: "#555" },
    { bg: "#0a1e12", border: "#1a4029", extColor: "#40c870", labelColor: "#cccccc", subColor: "#555" },
  ],
};

const LIGHT: ThemeTokens = {
  pageBg: "#f4f4f5",
  pageColor: "#111111",
  headerBg: "rgba(244,244,245,0.92)",
  headerBorder: "#e4e4e7",
  logoColor: "#111111",
  pillBorder: "#d4d4d8",
  pillText: "#888",
  toggleBg: "#ffffff",
  toggleBorder: "#d4d4d8",
  toggleColor: "#666",
  accentText: "#4d6b00",
  subText: "#888",
  dropBg: "#ffffff",
  dropBorder: "#d4d4d8",
  dropActiveBg: "#fefff0",
  dropActiveBorder: "#8a9e00",
  dropIconBg: "#f4f4f5",
  dropIconBorder: "#e4e4e7",
  dropIconColor: "#aaa",
  dropIconActiveColor: "#4d6b00",
  dropText: "#888",
  dropBrowse: "#111111",
  dropBrowseActive: "#4d6b00",
  dropHint: "#bbb",
  extBg: "#f4f4f5",
  extBorder: "#e4e4e7",
  extColor: "#aaa",
  cardBg: "#ffffff",
  cardBorder: "#e4e4e7",
  cardDoneBg: "#f0fdf4",
  cardDoneBorder: "#86efac",
  cardErrorBg: "#fff1f2",
  cardErrorBorder: "#fca5a5",
  fileNameColor: "#111111",
  fileMetaColor: "#999",
  fileErrorColor: "#dc2626",
  badges: {
    img: { background: "#dbeafe", color: "#1d4ed8", border: "1px solid #93c5fd" },
    doc: { background: "#ede9fe", color: "#6d28d9", border: "1px solid #c4b5fd" },
    txt: { background: "#dcfce7", color: "#15803d", border: "1px solid #86efac" },
  },
  removeBg: "transparent",
  removeBorder: "#e4e4e7",
  removeColor: "#bbb",
  removeHoverColor: "#555",
  removeHoverBorder: "#aaa",
  spinnerColor: "#4d6b00",
  convertingText: "#4d6b00",
  doneBg: "#dcfce7",
  doneText: "#16a34a",
  retryColor: "#dc2626",
  convertAllShadow: "0 4px 24px rgba(100,130,0,0.15)",
  formatCards: [
    { bg: "#eff6ff", border: "#bfdbfe", extColor: "#2563eb", labelColor: "#333", subColor: "#888" },
    { bg: "#f5f3ff", border: "#ddd6fe", extColor: "#7c3aed", labelColor: "#333", subColor: "#888" },
    { bg: "#f0fdf4", border: "#bbf7d0", extColor: "#16a34a", labelColor: "#333", subColor: "#888" },
  ],
};

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
];
const ACCEPTED_EXT = ".jpg,.jpeg,.png,.webp,.docx,.txt";

function getFileInfo(file: File) {
  if (file.type.startsWith("image/")) {
    const ext = file.name.split(".").pop()?.toUpperCase() ?? "IMG";
    return { label: "Image", ext, badge: "img" as const };
  }
  if (file.name.endsWith(".docx")) return { label: "Word Document", ext: "DOCX", badge: "doc" as const };
  if (file.type === "text/plain") return { label: "Plain Text", ext: "TXT", badge: "txt" as const };
  return { label: "File", ext: "FILE", badge: "txt" as const };
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const SunIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [files, setFiles] = useState<FileItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("pdf-converter-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("pdf-converter-theme", next);
  };

  const T = theme === "dark" ? DARK : LIGHT;

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const valid = Array.from(incoming).filter(
      (f) => ACCEPTED_TYPES.includes(f.type) || f.name.endsWith(".docx")
    );
    setFiles((prev) => [
      ...prev,
      ...valid.map((f) => ({ id: crypto.randomUUID(), file: f, status: "idle" as FileStatus })),
    ]);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  }, []);

  const convertFile = async (id: string) => {
    const item = files.find((f) => f.id === id);
    if (!item) return;
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "converting" } : f)));
    try {
      await convertToPDF(item.file);
      setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "done" } : f)));
    } catch (err) {
      setFiles((prev) =>
        prev.map((f) => (f.id === id ? { ...f, status: "error", error: (err as Error).message } : f))
      );
    }
  };

  const convertAll = async () => {
    for (const item of files.filter((f) => f.status === "idle")) await convertFile(item.id);
  };

  const idleCount = files.filter((f) => f.status === "idle").length;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: T.pageBg,
        color: T.pageColor,
        transition: "background 0.25s ease, color 0.25s ease",
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          borderBottom: `1px solid ${T.headerBorder}`,
          background: T.headerBg,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          position: "sticky",
          top: 0,
          zIndex: 10,
          padding: "14px 24px",
          transition: "background 0.25s ease, border-color 0.25s ease",
        }}
      >
        <div
          style={{
            maxWidth: 680,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 28, height: 28, background: "#e8ff5a", borderRadius: 7,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span style={{ color: "#000", fontSize: 9, fontWeight: 900, letterSpacing: "-0.5px", fontFamily: "monospace" }}>
                PDF
              </span>
            </div>
            <span style={{ fontWeight: 700, fontSize: 15, color: T.logoColor, letterSpacing: "-0.3px" }}>PDFly</span>
          </div>

          {/* Right side controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 34, height: 34,
                background: T.toggleBg,
                border: `1px solid ${T.toggleBorder}`,
                borderRadius: 8,
                color: T.toggleColor,
                cursor: "pointer",
                transition: "all 0.15s ease",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = theme === "dark" ? "#444" : "#aaa"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.toggleBorder; }}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>

          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "56px 24px 80px" }}>

        {/* ── Hero ── */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1
            style={{
              fontSize: 46, fontWeight: 800, letterSpacing: "-1.5px",
              lineHeight: 1.15, marginBottom: 12,
            }}
          >
            Convert files to{" "}
            <span style={{ color: T.accentText, transition: "color 0.25s ease" }}>PDF</span>
          </h1>
          <p style={{ fontSize: 15, color: T.subText, lineHeight: 1.6, transition: "color 0.25s ease" }}>
            Images, Word docs, and plain text — processed right in your browser.
            <br />
            Nothing leaves your device.
          </p>
        </div>

        {/* ── Drop Zone ── */}
        <div
          onDrop={onDrop}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onClick={() => inputRef.current?.click()}
          style={{
            border: `2px dashed ${dragging ? T.dropActiveBorder : T.dropBorder}`,
            borderRadius: 16,
            padding: "44px 32px",
            textAlign: "center",
            cursor: "pointer",
            background: dragging ? T.dropActiveBg : T.dropBg,
            transition: "all 0.15s ease",
            marginBottom: 20,
            transform: dragging ? "scale(1.005)" : "scale(1)",
            boxShadow: theme === "light" ? "0 1px 4px rgba(0,0,0,0.06)" : "none",
          }}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={ACCEPTED_EXT}
            style={{ display: "none" }}
            onChange={(e) => addFiles(e.target.files)}
          />

          {/* Upload icon tile */}
          <div
            style={{
              width: 56, height: 56, borderRadius: 14,
              background: T.dropIconBg,
              border: `1px solid ${T.dropIconBorder}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px",
              transition: "background 0.25s ease",
            }}
          >
            <svg
              width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke={dragging ? T.dropIconActiveColor : T.dropIconColor}
              strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
              style={{ transition: "stroke 0.15s ease" }}
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>

          <p style={{ fontSize: 14, color: T.dropText, marginBottom: 6 }}>
            Drop files here or{" "}
            <span
              style={{
                color: dragging ? T.dropBrowseActive : T.dropBrowse,
                textDecoration: "underline",
                textUnderlineOffset: 3,
                transition: "color 0.15s ease",
              }}
            >
              browse
            </span>
          </p>
          <p style={{ fontSize: 12, color: T.dropHint, marginBottom: 20 }}>Up to 50 MB per file</p>

          {/* Format chips */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            {[".jpg", ".png", ".webp", ".docx", ".txt"].map((ext) => (
              <span
                key={ext}
                style={{
                  fontFamily: "monospace",
                  fontSize: 11,
                  color: T.extColor,
                  background: T.extBg,
                  border: `1px solid ${T.extBorder}`,
                  borderRadius: 4,
                  padding: "2px 8px",
                  transition: "background 0.25s ease, color 0.25s ease",
                }}
              >
                {ext}
              </span>
            ))}
          </div>
        </div>

        {/* ── File List ── */}
        {files.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
            {files.map((item) => {
              const info = getFileInfo(item.file);
              const badge = T.badges[info.badge];
              const isDone = item.status === "done";
              const isError = item.status === "error";

              return (
                <div
                  key={item.id}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 16px", borderRadius: 12,
                    background: isDone ? T.cardDoneBg : isError ? T.cardErrorBg : T.cardBg,
                    border: `1px solid ${isDone ? T.cardDoneBorder : isError ? T.cardErrorBorder : T.cardBorder}`,
                    transition: "background 0.2s ease, border-color 0.2s ease",
                    boxShadow: theme === "light" ? "0 1px 3px rgba(0,0,0,0.05)" : "none",
                  }}
                >
                  {/* Type badge */}
                  <div
                    style={{
                      width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "monospace", fontSize: 9, fontWeight: 900,
                      ...badge,
                    }}
                  >
                    {info.ext}
                  </div>

                  {/* File info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: 14, fontWeight: 500, color: T.fileNameColor,
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      }}
                    >
                      {item.file.name}
                    </p>
                    <p style={{ fontSize: 12, color: T.fileMetaColor, marginTop: 2 }}>
                      {info.label} · {formatSize(item.file.size)}
                    </p>
                    {isError && (
                      <p
                        style={{
                          fontSize: 11, color: T.fileErrorColor, marginTop: 4,
                          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                        }}
                      >
                        {item.error}
                      </p>
                    )}
                  </div>

                  {/* Actions / Status */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                    {item.status === "idle" && (
                      <>
                        <button
                          onClick={() => convertFile(item.id)}
                          style={{
                            background: "#e8ff5a", color: "#000",
                            border: "none", borderRadius: 8,
                            padding: "6px 14px", fontSize: 12, fontWeight: 700,
                            cursor: "pointer", transition: "background 0.1s",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "#f5ff80")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "#e8ff5a")}
                        >
                          Convert
                        </button>
                        <button
                          onClick={() => setFiles((prev) => prev.filter((f) => f.id !== item.id))}
                          style={{
                            width: 30, height: 30,
                            border: `1px solid ${T.removeBorder}`,
                            borderRadius: 7,
                            background: T.removeBg,
                            color: T.removeColor,
                            cursor: "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            transition: "all 0.1s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = T.removeHoverColor;
                            e.currentTarget.style.borderColor = T.removeHoverBorder;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = T.removeColor;
                            e.currentTarget.style.borderColor = T.removeBorder;
                          }}
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </>
                    )}

                    {item.status === "converting" && (
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <svg
                          className="animate-spin"
                          width="16" height="16" viewBox="0 0 24 24" fill="none"
                          stroke={T.spinnerColor} strokeWidth="2.5" strokeLinecap="round"
                        >
                          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        </svg>
                        <span style={{ fontSize: 12, color: T.convertingText }}>Converting…</span>
                      </div>
                    )}

                    {isDone && (
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div
                          style={{
                            width: 20, height: 20, borderRadius: "50%",
                            background: T.doneBg,
                            display: "flex", alignItems: "center", justifyContent: "center",
                          }}
                        >
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={T.doneText} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <span style={{ fontSize: 12, color: T.doneText }}>Downloaded</span>
                      </div>
                    )}

                    {isError && (
                      <button
                        onClick={() => convertFile(item.id)}
                        style={{
                          display: "flex", alignItems: "center", gap: 5,
                          fontSize: 12, color: T.retryColor,
                          background: "transparent", border: "none",
                          cursor: "pointer", padding: 0,
                        }}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="1 4 1 10 7 10" />
                          <path d="M3.51 15a9 9 0 1 0 .49-3.9" />
                        </svg>
                        Retry
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Convert All ── */}
        {files.length > 1 && idleCount > 0 && (
          <button
            onClick={convertAll}
            style={{
              width: "100%", padding: "14px 0",
              background: "#e8ff5a", color: "#000",
              border: "none", borderRadius: 12,
              fontSize: 14, fontWeight: 700,
              cursor: "pointer", transition: "background 0.1s",
              boxShadow: T.convertAllShadow,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5ff80")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#e8ff5a")}
          >
            Convert all {idleCount} {idleCount === 1 ? "file" : "files"} →
          </button>
        )}

        {/* ── Empty state: format cards ── */}
        {files.length === 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 12,
              marginTop: 32,
            }}
          >
            {[
              { ext: "JPG / PNG", label: "Images",     sub: "Photos, screenshots, WebP" },
              { ext: "DOCX",      label: "Word Docs",  sub: "Microsoft Word documents"  },
              { ext: "TXT",       label: "Plain Text", sub: "Text files, notes, code"   },
            ].map((fmt, i) => {
              const fc = T.formatCards[i];
              return (
                <div
                  key={fmt.label}
                  style={{
                    background: fc.bg,
                    border: `1px solid ${fc.border}`,
                    borderRadius: 12,
                    padding: "16px 14px",
                    transition: "background 0.25s ease",
                    boxShadow: theme === "light" ? "0 1px 3px rgba(0,0,0,0.04)" : "none",
                  }}
                >
                  <span style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 900, color: fc.extColor }}>
                    {fmt.ext}
                  </span>
                  <p style={{ fontSize: 13, fontWeight: 600, color: fc.labelColor, marginTop: 8 }}>
                    {fmt.label}
                  </p>
                  <p style={{ fontSize: 11, color: fc.subColor, marginTop: 4, lineHeight: 1.5 }}>
                    {fmt.sub}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
