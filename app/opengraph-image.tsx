import { ImageResponse } from "next/og";

export const size        = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width:           "100%",
          height:          "100%",
          display:         "flex",
          flexDirection:   "column",
          alignItems:      "center",
          justifyContent:  "center",
          background:      "#0c0c0c",
          fontFamily:      "sans-serif",
          position:        "relative",
        }}
      >
        {/* Subtle top glow */}
        <div
          style={{
            position:   "absolute",
            top:        -120,
            left:       "50%",
            transform:  "translateX(-50%)",
            width:      800,
            height:     400,
            background: "radial-gradient(ellipse, rgba(232,255,90,0.12) 0%, transparent 70%)",
            display:    "flex",
          }}
        />

        {/* Logo row */}
        <div
          style={{
            display:        "flex",
            alignItems:     "center",
            gap:            14,
            marginBottom:   36,
          }}
        >
          <div
            style={{
              width:          52,
              height:         52,
              background:     "#e8ff5a",
              borderRadius:   12,
              display:        "flex",
              alignItems:     "center",
              justifyContent: "center",
              fontSize:       13,
              fontWeight:     900,
              color:          "#000",
              letterSpacing:  "-0.5px",
            }}
          >
            PDF
          </div>
          <span style={{ fontSize: 34, fontWeight: 800, color: "#ffffff", letterSpacing: "-1px" }}>
            PDFly
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            display:       "flex",
            flexDirection: "column",
            alignItems:    "center",
            gap:           0,
          }}
        >
          <div
            style={{
              fontSize:      68,
              fontWeight:    800,
              color:         "#ffffff",
              letterSpacing: "-2px",
              lineHeight:    1.1,
              display:       "flex",
            }}
          >
            Convert files to
          </div>
          <div
            style={{
              fontSize:      68,
              fontWeight:    800,
              color:         "#e8ff5a",
              letterSpacing: "-2px",
              lineHeight:    1.1,
              display:       "flex",
            }}
          >
            PDF — free.
          </div>
        </div>

        {/* Supported formats */}
        <div
          style={{
            display:    "flex",
            gap:        12,
            marginTop:  32,
          }}
        >
          {["JPG", "PNG", "WebP", "DOCX", "TXT"].map((fmt) => (
            <div
              key={fmt}
              style={{
                background:   "#1a1a1a",
                border:       "1px solid #2e2e2e",
                borderRadius: 8,
                padding:      "8px 18px",
                fontSize:     18,
                fontWeight:   700,
                color:        "#888",
                fontFamily:   "monospace",
              }}
            >
              {fmt}
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div
          style={{
            display:       "flex",
            gap:           24,
            marginTop:     36,
          }}
        >
          {[
            { icon: "🔒", label: "No uploads" },
            { icon: "✓",  label: "100% free"  },
            { icon: "⚡", label: "Instant"     },
          ].map((b) => (
            <div
              key={b.label}
              style={{
                display:    "flex",
                alignItems: "center",
                gap:        6,
                fontSize:   16,
                color:      "#555",
              }}
            >
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
