import HeroSection from "@/components/home/HeroSection";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import NewArrivals from "@/components/home/NewArrivals";
import EditorialBanner from "@/components/home/EditorialBanner";
import CustomerReviews from "@/components/home/CustomerReviews";
import Newsletter from "@/components/home/Newsletter";


export default function Home() {
    return (
        <div className="flex flex-col flex-1">
            <HeroSection />
            <CategoryShowcase />
            <NewArrivals />
            <EditorialBanner />
            <CustomerReviews />
            <Newsletter />
          
        </div>
    );
}