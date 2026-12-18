"use client";

import Image from "next/image";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { scrollToTarget } from "@/lib/scroll";
import { PhotoPlaceholder } from "@/components/ui/Placeholder";

export function Footer() {
  const year = new Date().getFullYear();

  const quickLinks = [...site.nav, { id: "get-involved", label: "Get Involved" }];

  return (
    <footer className="relative overflow-hidden bg-green-dark text-white">
      <div className="container-x relative pt-16 pb-8 sm:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:gap-8">
          {/* About */}
          <div>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(0);
              }}
              className="inline-flex items-center gap-3"
              aria-label="ROTHYAWI — back to top"
            >
              <span className="grid h-14 w-14 place-items-center rounded-[2px] bg-white p-1.5">
                <Image src={site.logoWebp} alt={site.logoAlt} width={56} height={67} className="h-11 w-auto object-contain" />
              </span>
              <span className="flex flex-col">
                <span className="font-display text-2xl font-bold leading-none tracking-[0.04em] text-white">
                  ROTHYAWI
                </span>
                <span className="mt-1 max-w-[15rem] text-[0.68rem] font-semibold leading-tight text-white/75">
                  {site.fullName}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
              {site.about.paragraphs[0]}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {site.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(item.id);
                    }}
                    className="text-sm text-white/80 underline-offset-4 transition-colors hover:text-gold hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {site.footer.contactTitle}
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex items-start gap-2.5 text-white/85 underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-start gap-2.5 text-white/85 underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{site.contact.address}</span>
              </li>
              <li className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  <Instagram className="h-4 w-4 text-gold" aria-hidden="true" />
                  {site.contact.instagramHandle}
                </a>
                <a
                  href={site.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  <Facebook className="h-4 w-4 text-gold" aria-hidden="true" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          {/* Gallery */}
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {site.footer.galleryTitle}
            </h2>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {Array.from({ length: site.footer.gallerySlots }).map((_, i) => (
                <div key={i} className="aspect-square">
                  <PhotoPlaceholder
                    tone="dark"
                    label="[PLACEHOLDER: photo]"
                    showLabel={false}
                    className="p-1"
                    iconClassName="h-5 w-5"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/70">
            © {year} ROTHYAWI. All rights reserved.
          </p>
          <p className="text-xs text-white/70">{site.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
