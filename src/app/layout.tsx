import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Meet Parekh | Junior DevOps Engineer",
  description:
    "Portfolio of Meet Parekh — Junior DevOps Engineer specializing in AWS, Terraform, Docker, Kubernetes, GitHub Actions, and Java/Spring Boot backend systems.",
  openGraph: {
    title: "Meet Parekh | Junior DevOps Engineer",
    description:
      "Building automated cloud infrastructure, containerized microservices, and reliable CI/CD delivery pipelines.",
    type: "website",
    images: ["/meet-portrait.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground selection:bg-sky-400/30 selection:text-sky-100">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
