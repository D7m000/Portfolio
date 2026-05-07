import "./App.css";
import Navbar from "./components/layout/navbar";
import Footer from "./components/layout/footer";
import About from "./components/sections/about";
import Contact from "./components/sections/contact";
import Hero from "./components/sections/hero";
import Projects from "./components/sections/projects";
import Skills from "./components/sections/skills";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
