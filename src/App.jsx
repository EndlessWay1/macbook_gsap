import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductViewer from "./components/ProductViewer";
import Performance from "./components/Performance";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import Showcase from "./components/Showcase";
import Highlights from "./components/Highlights";
import Footer from "./components/Footer";
import Features from "./components/Features";

gsap.registerPlugin(ScrollTrigger, SplitText);

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductViewer />
      <Showcase />
      <Performance />
      <Features />
      <Highlights />
      <Footer />
      <div className='h-dvh'>Hello</div>
      <div className='h-dvh' />
    </>
  );
}

export default App;
