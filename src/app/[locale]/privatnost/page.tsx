import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getDictionary, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return { ...pageMetadata({ locale, title: t.meta.privacyTitle, description: t.privacy.body[0], path: "/privatnost" }), robots: { index: false } };
}

export default async function PrivacyPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <>
      <Header locale={locale} t={t.nav} />
      <main id="sadrzaj" className="bg-cream pb-32 pt-40">
        <article className="container-lux max-w-3xl">
          <h1 className="display text-5xl text-ink sm:text-6xl">{t.privacy.title}</h1>
          <div className="mt-10 space-y-6 text-[1.02rem] leading-[1.85] text-ink-soft">
            {t.privacy.body.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </article>
      </main>
      <Footer locale={locale} t={t.footer} nav={t.nav} contact={t.contact} />
    </>
  );
}
