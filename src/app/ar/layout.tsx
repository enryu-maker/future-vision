import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import Link from "next/link";
import "../../styles.css";
import { GoogleAnalytics } from "@/components/google-analytics";
import { Monogram } from "@/components/luxury";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { AR, ARABIC_PAGES } from "@/data/arabic";
import { PHONES, SITE } from "@/data/contact";
import { ARABIC_PATHS, arabicPath } from "@/data/seo";

const tajawal = Tajawal({
    subsets: ["arabic", "latin"],
    weight: ["300", "400", "500", "700"],
    variable: "--font-arabic",
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE.url),
    title: { default: AR.siteName, template: "%s | فيوتشر فيجن" },
    robots: { index: true, follow: true },
};

const linkCls = "hover:text-orange-500 transition-colors";

function PageLinks() {
    return ARABIC_PATHS.map((path) => (
        <Link key={path} href={arabicPath(path)} className={linkCls}>{ARABIC_PAGES[path].label}</Link>
    ));
}

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ar" dir="rtl" className={tajawal.variable} suppressHydrationWarning>
            <body className="antialiased bg-background text-foreground min-h-screen flex flex-col" suppressHydrationWarning>
                <GoogleAnalytics />
                <StructuredData />
                <header className="brand-panel fixed inset-x-0 top-0 z-50 border-b border-white/10">
                    <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4 lg:px-12">
                        <Monogram href="/ar" className="max-w-[60vw]" />
                        <nav aria-label="القائمة الرئيسية" className="order-last flex w-full gap-6 overflow-x-auto whitespace-nowrap text-sm text-white/80 xl:order-none xl:w-auto">
                            <PageLinks />
                        </nav>
                        <Link href="/" hrefLang="en" lang="en" className={`text-sm text-white/80 ${linkCls}`}>English</Link>
                    </div>
                </header>
                <main className="flex-grow">{children}</main>
                <footer className="brand-panel border-t border-white/10 text-white/80">
                    <div className="mx-auto max-w-[1400px] space-y-6 px-6 py-16 text-sm lg:px-12">
                        <p className="text-lg text-white">{AR.siteName}</p>
                        <nav aria-label="روابط الموقع" className="flex flex-wrap gap-x-6 gap-y-3"><PageLinks /></nav>
                        <p className="flex flex-wrap gap-x-6 gap-y-3">
                            <a href={`tel:${PHONES[0].tel}`} dir="ltr" className={linkCls}>{PHONES[0].display}</a>
                            <a href={`mailto:${SITE.email}`} dir="ltr" className={linkCls}>{SITE.email}</a>
                            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={linkCls}>إنستغرام</a>
                        </p>
                        <p className="text-white/55">&copy; {new Date().getFullYear()} {AR.siteName}. جميع الحقوق محفوظة.</p>
                    </div>
                </footer>
                <WhatsAppButton label="تواصل معنا عبر واتساب" />
            </body>
        </html>
    );
}
