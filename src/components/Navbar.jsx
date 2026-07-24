import { useGSAP } from "@gsap/react";
import { navLinks } from "../constants";
import gsap from "gsap";

function Navbar() {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "header",
        start: "bottom top",
        toggleActions: "play none none reverse",
      },
    });

    tl.fromTo(
      "header",
      { backgroundColor: "#000000" },
      {
        backgroundColor: "#00000050",
        ease: "power1.inOut",
      },
    );
  });

  return (
    <header>
      <nav>
        <img src='./logo.svg' alt='apple logo' />

        <ul>
          {navLinks.map(({ label }) => (
            <li key={label}>
              <a href={`#${label}`}>{label}</a>
            </li>
          ))}
        </ul>

        <div className='flex-center gap-3'>
          <button>
            <img src='/search.svg' alt='search' />
          </button>
          <button>
            <img src='/cart.svg' alt='cart' />
          </button>
        </div>
      </nav>
    </header>
  );
}
export default Navbar;
