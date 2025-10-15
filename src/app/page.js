import HeroSection from "./components/HeroSection";
import AboutUs from "./components/AboutSection";
import CardSection from "./components/CardSection";
import MenuSection from "./components/MenuSection";
import SpecialEvents from "./components/SpecialEvents";
import InstagramSection from "./components/InstagramSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutUs/>
      <CardSection/>
      <MenuSection/>
      <SpecialEvents/>
      <InstagramSection/>
      <Footer/>
    </main>
  );
}
