import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Why from "@/components/Why";
import Stats from "@/components/Stats";
import Steps from "@/components/Steps";
import Testimonials from "@/components/Testimonials";
import Areas from "@/components/Areas";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingCall from "@/components/FloatingCall";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Why />
        <Stats />
        <Steps />
        <Testimonials />
        <Areas />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
      <ChatBot />
    </>
  );
}
