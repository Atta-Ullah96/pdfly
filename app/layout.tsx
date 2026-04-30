import type { Metadata, Viewport } from "next";
import "./globals.css";

// ── Update this before deploying ────────────────────────────────────────────
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.com";
// ────────────────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)",  color: "#0c0c0c" },
    { media: "(prefers-color-scheme: light)", color: "#f4f4f5" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // ── Core ──────────────────────────────────────────────────────────────────
  title: {
    default:  "PDFly – Free Online PDF Converter | Convert Images & Docs to PDF",
    template: "%s | PDFly",
  },
  description:
    "PDFly converts images (JPG, PNG, WebP), Word documents (DOCX), and text files (TXT) to PDF for free. 100% private — everything runs in your browser. No file uploads, no account, no limits.",
  keywords: [
    "PDFly",
    "PDF converter",
    "convert to PDF",
    "free PDF converter",
    "JPG to PDF",
    "PNG to PDF",
    "WebP to PDF",
    "image to PDF",
    "Word to PDF",
    "DOCX to PDF",
    "TXT to PDF",
    "text file to PDF",
    "online PDF converter",
    "convert image to PDF online",
    "convert Word document to PDF",
    "free PDF tool no upload",
    "private PDF converter",
    "browser based PDF converter",
    "PDF converter no registration",
    "convert files to PDF free",
    "offline PDF converter",
  ],
  authors:   [{ name: "PDFly", url: SITE_URL }],
  creator:   "PDFly",
  publisher: "PDFly",
  category:  "Productivity",

  // ── Indexing ──────────────────────────────────────────────────────────────
  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },

  // ── Canonical ─────────────────────────────────────────────────────────────
  alternates: {
    canonical: "/",
  },

  // ── Open Graph ────────────────────────────────────────────────────────────
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         SITE_URL,
    siteName:    "PDFly",
    title:       "PDFly – Free Online PDF Converter | Convert Images & Docs to PDF",
    description:
      "Convert images, Word docs, and text files to PDF for free with PDFly. 100% private — everything runs in your browser. No uploads, no registration.",
    images: [
      {
        url:    "/opengraph-image",
        width:  1200,
        height: 630,
        alt:    "PDFly – Free, Private, Browser-Based PDF Converter",
      },
    ],
  },

  // ── Twitter / X ───────────────────────────────────────────────────────────
  twitter: {
    card:        "summary_large_image",
    title:       "PDFly – Free Online PDF Converter | Convert Images & Docs to PDF",
    description:
      "Convert images, Word docs, and text files to PDF for free with PDFly. 100% private — runs entirely in your browser. No uploads, no registration.",
    images: ["/opengraph-image"],
  },

  // ── Misc ──────────────────────────────────────────────────────────────────
  formatDetection: {
    email:     false,
    address:   false,
    telephone: false,
  },
};

// ── JSON-LD Structured Data ────────────────────────────────────────────────
const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "PDFly",
  url: SITE_URL,
  description:
    "PDFly is a free online tool to convert images (JPG, PNG, WebP), Microsoft Word documents (DOCX), and plain text files (TXT) to PDF. Runs entirely in the browser — no uploads, no registration required.",
  applicationCategory: "UtilityApplication",
  operatingSystem: "All",
  browserRequirements: "Requires a modern browser with JavaScript enabled",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Convert JPG to PDF",
    "Convert PNG to PDF",
    "Convert WebP to PDF",
    "Convert DOCX to PDF",
    "Convert TXT to PDF",
    "Batch convert multiple files",
    "No file upload — 100% private",
    "No registration required",
    "No file size limit except browser memory",
    "Works offline after first load",
  ],
  screenshot: `${SITE_URL}/opengraph-image`,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is PDFly completely free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, PDFly is 100% free to use with no hidden fees, subscriptions, or registration required.",
      },
    },
    {
      "@type": "Question",
      name: "Are my files safe? Does PDFly upload them to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your files never leave your device. All conversion happens locally in your browser using JavaScript. Nothing is uploaded to any server.",
      },
    },
    {
      "@type": "Question",
      name: "What file formats can I convert to PDF with PDFly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can convert JPG, PNG, and WebP images, Microsoft Word documents (.docx), and plain text files (.txt) to PDF.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a file size or quantity limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Each file can be up to 50 MB. You can convert as many files as you like in one session — there is no daily limit.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to create an account or sign up?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No account or sign-up is required. Open PDFly, drop your files, and convert instantly.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert multiple files at once?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can add multiple files and use the 'Convert All' button to convert them all at once.",
      },
    },
    {
      "@type": "Question",
      name: "Does PDFly work on mobile devices?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, PDFly works on any modern browser including mobile browsers on iOS and Android.",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        {children}

        {/* WebApplication structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webAppJsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {/* FAQ structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
