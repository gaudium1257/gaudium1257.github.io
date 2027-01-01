import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { LanguageToggle } from "@/components/language-toggle";
import { MotionEffects } from "@/components/motion-effects";
import { ScrollSpy } from "@/components/scroll-spy";
import { cx, LINK } from "@/components/ui";
import { sections } from "@/config/sections";
import { getContent } from "@/content/load";
import { hasLocale, locales, t } from "@/i18n/config";
import { verificationMeta } from "@/config/verification";
import { getDictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { openGraph, SITE_URL } from "@/lib/og-meta";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// phone browser bar in the light lilac of the site (token primary-50; owner pick 2026.11)
export const viewport: Viewport = { themeColor: "#f5f3ff" };

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = getDictionary(locale);
  const { profile } = getContent();
  const name = profile ? t(profile.name, locale) : dict.meta.title;
  const title = `${name} | ${dict.meta.title}`;
  const description = profile
    ? t(profile.headline, locale)
    : dict.meta.description;
  return {
    // absolute URLs for link previews (og:image, og:url)
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${name}` },
    description: profile ? t(profile.intro, locale) : dict.meta.description,
    alternates: { languages: { ko: "/ko/", en: "/en/" } },
    ...openGraph({
      locale,
      title,
      description,
      path: "",
      image: "home",
      alt: fill(dict.meta.ogAlt, { name }),
    }),
    other: verificationMeta,
  };
}

const DESK =
  "relative flex h-16 items-center px-2.5 text-ui font-medium text-muted transition-colors hover:text-ink active:bg-primary-50 focus-visible:z-10 focus-visible:-outline-offset-2 data-[current=true]:text-ink after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:bg-primary after:opacity-0 data-[current=true]:after:opacity-100 forced-colors:after:bg-[CanvasText] xl:px-3 xl:after:inset-x-3";
const MOB =
  "relative flex h-9 items-center justify-center text-sm font-medium text-muted transition-colors hover:text-ink active:bg-primary-50 focus-visible:z-10 focus-visible:-outline-offset-2 data-[current=true]:text-ink after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary after:opacity-0 data-[current=true]:after:opacity-100 forced-colors:after:bg-[CanvasText] whitespace-nowrap md:h-11 md:px-3 md:text-ui";

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { profile } = getContent();
  const name = profile ? t(profile.name, locale) : dict.meta.title;
  const year = new Date().getFullYear();
  // Nav links always point at the home sections; the home page's ScrollSpy marks the current one.
  const nav = (cls: string) =>
    sections.map((s) => (
      <li key={s.id} className={"wide" in s ? "col-span-2" : undefined}>
        <a href={`/${locale}/#${s.id}`} data-nav={s.id} className={cls}>
          {dict.nav[s.label]}
        </a>
      </li>
    ));

  return (
    <html
      lang={locale}
      className="scroll-pt-32 md:scroll-pt-24 lg:scroll-pt-20 tiny:scroll-pt-0"
    >
      <body>
        <a
          href="#main"
          className="sr-only z-60 rounded-node bg-ink px-4 py-2 text-ui text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {dict.common.skip}
        </a>
        <header className="sticky top-0 z-50 border-b border-line bg-white tiny:static">
          <div className="shell flex h-11 items-center gap-4 lg:h-16">
            <a
              href={`/${locale}/`}
              data-home
              translate="no"
              className="group/home flex items-center gap-2.5 text-lead font-bold tracking-tight text-ink active:text-primary-700"
            >
              {/* the site's TH mark (same art as the tab icon); decorative, the name says it */}
              {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimizer in static export */}
              <img
                src="/brand/th-mark.svg"
                alt=""
                width={32}
                height={32}
                className="size-7 shrink-0 lg:size-8"
              />
              <span className="decoration-2 underline-offset-[6px] group-hover/home:underline">
                {name}
              </span>
            </a>
            <nav
              aria-label={dict.common.navLabel}
              className="ml-auto hidden lg:block"
            >
              <ul className="flex">{nav(DESK)}</ul>
            </nav>
            <LanguageToggle
              locale={locale}
              label={dict.common.langLabel}
              names={dict.common.langNames}
            />
          </div>
          <nav
            aria-label={dict.common.navLabel}
            className="border-t border-line lg:hidden"
          >
            <ul className="shell grid grid-cols-4 md:flex md:justify-between">
              {nav(MOB)}
            </ul>
          </nav>
        </header>
        {children}
        <footer className="border-t border-line">
          <div className="shell flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-muted">
            <p>
              {"©\u00a0"}
              {year} <span translate="no">{name}</span>
            </p>
            <a
              href="#main"
              className={cx(
                "inline-flex min-h-6 items-center font-medium",
                LINK,
              )}
            >
              {dict.common.backToTop}
            </a>
          </div>
        </footer>
        <p role="status" aria-live="polite" className="sr-only" data-status />
        <ScrollSpy />
        <MotionEffects />
        {/* visitor counts for the owner's Gaudium Hub: no cookies, no IP stored */}
        <script
          async
          src="https://gaudium-hub-collector.twehokim.workers.dev/t.js"
          data-site="portfolio"
        />
      </body>
    </html>
  );
}
