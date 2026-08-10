import Hero from "../../components/home/Hero";
import CategorySection from "../../components/category/CategorySection";
import ProductSection from "../../components/product/ProductSection";
import FlashSale from "../../components/flashsale/FlashSale";
import BestSeller from "../../components/bestseller/BestSeller";
import PromoBanner from "../../components/promo/PromoBanner";
import CustomerReview from "../../components/review/CustomerReview";
function Home() {
    return (
        <>
            <Hero />
            <CategorySection />
            <ProductSection/>
            <FlashSale/> 
            <BestSeller/>
            <PromoBanner/>
            <CustomerReview/>
        </>
    );
}

export default Home;  