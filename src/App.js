import About from "./Components/About/About";
import Skills from "./Components/Skills/Skills";
import Education from "./Components/Education/Education";
import Work from "./Components/Work/Work";
import Experience from "./Components/Experience/Experience";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Contact from "./Components/Contact/Contact";


function App() {
  return (
    <>
      {/* VERY THIN DARK STRIP */}
      <section className="relative h-[12vh] bg-[#050414] overflow-hidden">
        <div className="absolute inset-0
          bg-[linear-gradient(to_right,#4f4f4f30_1px,transparent_1px),
              linear-gradient(to_bottom,#4f4f4f30_1px,transparent_1px)]
          bg-[size:14px_24px]" />

        <Navbar />
      </section>

      {/* WHITE BACKGROUND WITH GRID */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0
          bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),
              linear-gradient(to_bottom,#00000010_1px,transparent_1px)]
          bg-[size:14px_24px]" />

        <div className="relative z-10">
          <About/>
          <Skills />
          <Work />
          <Experience />
          <Education />
          <Contact />
          <Footer />
        </div>
      </section>
    </>
  );
}
export default App;