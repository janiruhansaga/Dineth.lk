import Hero from "@/components/home/Hero";
import CorporateInfo from "@/components/home/CorporateInfo";
import RecyclingCategories from "@/components/home/RecyclingCategories";
import LatestNews from "@/components/home/LatestNews";
import ContactMap from "@/components/home/ContactMap";

export default function Home() {
  return (
    <>
      <Hero />
      <CorporateInfo />
      <RecyclingCategories />
      <LatestNews />
      <ContactMap />
    </>
  );
}
