import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChoose from "./components/WhyChoose";
import Events from "./components/Events";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";

function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <WhyChoose />
      <Events />
      <Stats />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
