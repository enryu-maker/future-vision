import Script from "next/script";

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

const GA_ID = "G-PH1S3E1640";

export function GoogleAnalytics() {
    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                // Loads after the page itself; events fired earlier wait in dataLayer.
                strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_ID}');
                    document.addEventListener('click', function (e) {
                        var link = e.target instanceof Element && e.target.closest('a[href]');
                        if (!link) return;
                        if (link.protocol === 'tel:') gtag('event', 'call_click');
                        else if (link.hostname === 'wa.me') gtag('event', 'whatsapp_click');
                    }, true);
                `}
            </Script>
        </>
    );
}
