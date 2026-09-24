import fs from "node:fs";
import path from "node:path";
import CinematicVideo from "@/components/CinematicVideo";
import CustomCursor from "@/components/CustomCursor";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import About from "@/components/sections/About";
import AI from "@/components/sections/AI";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Impact from "@/components/sections/Impact";
import Products from "@/components/sections/Products";
import Skills from "@/components/sections/Skills";
import Systems from "@/components/sections/Systems";
import { profile } from "@/lib/data";

// The résumé button only renders once the real PDF is committed to public/resume/.
const hasResume = fs.existsSync(path.join(process.cwd(), "public", profile.resumePath));

export default function Page() {
  return (
    <LenisProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <CinematicVideo />
      <CustomCursor />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero hasResume={hasResume} />
        <About />
        <Products />
        <Systems />
        <Impact />
        <Experience />
        <Education />
        <Certifications />
        <Skills />
        <AI />
        <Contact hasResume={hasResume} />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </LenisProvider>
  );
}
