import { useEffect, useState } from "react";
import Hero from "../../components/home/Hero";
import CategorySection from "../../components/category/CategorySection";
import ProductSection from "../../components/product/ProductSection";
import FlashSale from "../../components/flashsale/FlashSale";
import BestSeller from "../../components/bestseller/BestSeller";
import PromoBanner from "../../components/promo/PromoBanner";
import CustomerReview from "../../components/review/CustomerReview";
import BrandLogo from "../../components/brand/BrandLogo";

const OPENING_SESSION_KEY = "marchelStoreOpeningSeen";

function Home() {
    const [showOpening, setShowOpening] = useState(false);
    const [isClosingOpening, setIsClosingOpening] = useState(false);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

        try {
            if (window.sessionStorage.getItem(OPENING_SESSION_KEY)) return undefined;
        } catch {
            return undefined;
        }

        let showTimer;
        let closeTimer;
        let removeTimer;
        showTimer = window.setTimeout(() => {
            setShowOpening(true);
            try {
                window.sessionStorage.setItem(OPENING_SESSION_KEY, "true");
            } catch {
                // Opening tetap dapat dilewati jika penyimpanan sesi diblokir.
            }
            closeTimer = window.setTimeout(() => setIsClosingOpening(true), 850);
            removeTimer = window.setTimeout(() => setShowOpening(false), 1150);
        }, 0);

        return () => {
            window.clearTimeout(showTimer);
            window.clearTimeout(closeTimer);
            window.clearTimeout(removeTimer);
        };
    }, []);

    const skipOpening = () => {
        setIsClosingOpening(true);
        window.setTimeout(() => setShowOpening(false), 180);
    };

    return (
        <>
            {showOpening && (
                <div className={`pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-secondary-background px-6 text-center transition-opacity duration-400 ${isClosingOpening ? "opacity-0" : "opacity-100"}`} aria-live="polite">
                    <div>
                        <BrandLogo size="lg" className="opening-wordmark mb-5" />
                        <p className="opening-tagline font-display text-sm tracking-[.12em] text-text-secondary">Pilihan untuk keseharian</p>
                    </div>
                    <button type="button" onClick={skipOpening} className="pointer-events-auto absolute bottom-8 right-6 rounded-lg border border-midnight-border px-4 py-2 text-sm font-medium text-text-primary transition hover:border-accent-primary focus-visible:outline-2 focus-visible:outline-accent-primary" aria-label="Lewati intro Marchel Store">Lewati intro</button>
                </div>
            )}
            <Hero />
            <CategorySection />
            <ProductSection />
            <FlashSale />
            <BestSeller />
            <PromoBanner />
            <CustomerReview />
        </>
    );
}

export default Home;
