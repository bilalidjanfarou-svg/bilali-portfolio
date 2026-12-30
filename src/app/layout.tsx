
import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/providers/theme-provider";

export const metadata: Metadata = {
  title: "Bilali Djanfarou | Portfolio",
  description:
    "Portfolio de Bilali Djanfarou, étudiant en mathématiques et développeur web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        {/* Le thème est disponible dans toutes les pages */}
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
