import MotionProvider from "@/components/layout/MotionProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import Programs from "@/components/sections/Programs";
import Facilities from "@/components/sections/Facilities";
import Trainers from "@/components/sections/Trainers";
import Timetable from "@/components/sections/Timetable";
import Membership from "@/components/sections/Membership";
import Testimonials from "@/components/sections/Testimonials";
import Enquiry from "@/components/sections/Enquiry";

export default function Home() {
  return (
    <MotionProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Philosophy />
        <Programs />
        <Facilities />
        <Trainers />
        <Timetable />
        <Membership />
        <Testimonials />
        <Enquiry />
      </main>
      <Footer />
    </MotionProvider>
  );
}
