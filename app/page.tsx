import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Intention from "./components/Intention";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Works from "./components/Works";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Intention />
        <Education />
        <Experience />
        <Skills />
        <Works />
      </main>
      <Footer />
    </>
  );
}
