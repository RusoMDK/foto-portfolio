import type { Metadata } from "next";

export const siteConfig = {
  name: "Luisma Visuals",
  title: "Luisma Visuals · Portfolio fotográfico",
  description:
    "Portfolio fotográfico premium para retratos, eventos, campañas y fotografía de producto.",
  url: "https://example.com",
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export function createPageTitle(title: string) {
  return `${title} | ${siteConfig.name}`;
}
