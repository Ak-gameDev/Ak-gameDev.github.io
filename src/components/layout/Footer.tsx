import { Container } from "./Container";

import {
  FooterBrand,
  FooterNavigation,
  FooterResources,
  FooterBottom,
} from "./footer-components";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="space-y-10 py-10 lg:space-y-12 lg:py-16">
        <div className="grid min-w-0 grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <FooterBrand />
          </div>

          <FooterNavigation />

          <FooterResources />
        </div>

        <FooterBottom />
      </Container>
    </footer>
  );
}
