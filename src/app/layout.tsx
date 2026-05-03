import type { Metadata } from "next";
import { Inter, Lora, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Tại Sao Chúng Ta Yêu Thiên Chúa Khác Nhau? Nghiên cứu Liên ngành về Tính Độc bản trong Trải nghiệm Đức tin",
  description:
    "Cơ sở Thần học, Tâm lý học và Xã hội học về Tính Độc bản trong Trải nghiệm Tôn giáo Cá nhân và Phương thức Yêu mến Thiên Chúa.",
  keywords: [
    "Thần học",
    "Tâm lý học tôn giáo",
    "Xã hội học tôn giáo",
    "Kitô giáo",
    "Linh đạo",
    "Enneagram",
    "MBTI",
    "Big Five",
    "Sacred Pathways",
    "Việt Nam",
  ],
  authors: [{ name: "Nghiên cứu Thần học Liên ngành" }],
  openGraph: {
    title: "Tại Sao Chúng Ta Yêu Thiên Chúa Khác Nhau?",
    description:
      "Nghiên cứu Liên ngành về Tính Độc bản trong Trải nghiệm Đức tin.",
    type: "article",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${lora.variable} ${playfair.variable}`}
    >
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ScholarlyArticle",
              "headline": "Tại Sao Chúng Ta Yêu Thiên Chúa Khác Nhau?",
              "description":
                "Nghiên cứu Liên ngành về Tính Độc bản trong Trải nghiệm Đức tin.",
              "author": {
                "@type": "Organization",
                "name": "Nghiên cứu Thần học Liên ngành Học thuật",
              },
              "genre": "Theology",
              "keywords":
                "Thần học, Tâm lý học tôn giáo, Linh đạo, MBTI, Enneagram",
              "inLanguage": "vi",
            }),
          }}
        />
      </body>
    </html>
  );
}
