import { useEffect } from "react";
import "./styles.css";

export default function App() {
  useEffect(() => {
    const bg = document.querySelector(".bg") as HTMLElement;

    const handleScroll = () => {
      const y = window.scrollY;
      bg.style.transform = `translateY(${y * 0.4}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="container">
      {/* BACKGROUND LAYER ONLY MOVES */}
      <div className="bg"></div>

      {/* STATIC LOGO THAT NEVER MOVES */}
      <div className="logo-fixed">
        <div className="logo">
          H<span className="gold">O</span>G<span className="gold">C</span>
        </div>
        <p className="subtext">HOGC ENTERPRISE PVT LTD</p>
      </div>

      {/* Normal scroll content */}
      <section className="content">
        <h2>Lorem Ipsum</h2>
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>
        <p>
          Contrary to popular belief, Lorem Ipsum is not simply random text.
        </p>
      </section>
    </main>
  );
}
