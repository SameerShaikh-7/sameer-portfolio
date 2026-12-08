import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Capabilities from "@/components/sections/Capabilities";
import Services from "@/components/sections/Services";
import SelectedWork from "@/components/sections/SelectedWork";
import MyJourney from "@/components/sections/MyJourney";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import MotionEffects from "@/components/ui/MotionEffects";
import LoadingScreen from "@/components/ui/LoadingScreen";

export default function Page() {
  return (
    <MotionEffects>
      <LoadingScreen />
      <Navbar />
      <main className="w-full pt-20 flex-1 bg-surface overflow-hidden">
        <div className="flex flex-col w-full">
          {/* Hero + About animate themselves; MotionEffects reveals everything below (order matters) */}
          <Hero />
          <About />
          <Capabilities />
          <Services />
          <SelectedWork />
          <MyJourney />
          <Contact />
        </div>
      </main>
      <Footer />
    </MotionEffects>
  );
}