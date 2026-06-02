import { Heebo, Frank_Ruhl_Libre } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

const frank = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "LUXE · חוויית אירוח יוקרתית ודיסקרטית",
  description:
    "חוויית אירוח יוקרתית, פרטית ודיסקרטית ברמה הגבוהה ביותר. דגש על איכות, שירות אישי וסטנדרטים מוקפדים.",
  keywords: ["אירוח יוקרתי", "דיסקרטיות", "שירות אישי", "חוויה פרטית"],
  openGraph: {
    title: "LUXE · חוויית אירוח יוקרתית ודיסקרטית",
    description:
      "חוויית אירוח יוקרתית, פרטית ודיסקרטית ברמה הגבוהה ביותר.",
    locale: "he_IL",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0d0b0a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${frank.variable}`}>
      <body>{children}</body>
    </html>
  );
}
