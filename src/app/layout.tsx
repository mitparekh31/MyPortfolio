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
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://myportfolio.meetparekh.workers.dev"
  ),
  title: "Meet Parekh | DevOps Engineer",
  description:
    "Portfolio of Meet Parekh — DevOps Engineer specializing in AWS, Terraform, Docker, Kubernetes, GitHub Actions, and Java/Spring Boot backend systems.",
  openGraph: {
    title: "Meet Parekh | DevOps Engineer",
    description:
      "Building automated cloud infrastructure, containerized microservices, and reliable CI/CD delivery pipelines.",
    url: "https://myportfolio.meetparekh.workers.dev",
    type: "website",
    images: [
      {
        url: "/meet-portrait.jpg",
        width: 900,
        height: 1200,
        alt: "Meet Parekh — DevOps Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet Parekh | DevOps Engineer",
    description:
      "Building automated cloud infrastructure, containerized microservices, and reliable CI/CD delivery pipelines.",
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
