import { siteConfig } from "@/data/siteConfig";

export function formatPageTitle(title?: string): string {
  if (!title) {
    return siteConfig.title;
  }

  return `${title} | ${siteConfig.name}`;
}

export function updateMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

export function removeMetaTag(
  attribute: "name" | "property",
  key: string,
): void {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}
