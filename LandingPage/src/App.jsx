import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    // GSAP ScrollTrigger for windmill animation
    const tl = gsap.timeline({
      rotation: 360,
      x: 10,
      scrollTrigger: {

        scrub: 1,
        pin: true,
        trigger: "#pin-windmill",
        start: "50% 50%",
        endTrigger: "#pin-windmill-wrap",
        end: "bottom 50%",
      },
    });

    tl.to("#pin-windmill-svg", {
      rotateZ: 900,
      ease: 'none',
    });

    // Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      tl.kill();
    };
  }, []);

  return (
    <div className="page-root">
      {/* Spacer for scrolling */}
      <div style={{ height: '60vh' }} />

      {/* Windmill Section */}
      <section id="pin-windmill-wrap">
        <div id="pin-windmill">
          <svg id="pin-windmill-svg" width="160" height="160" viewBox="0 0 200 200" style={{ transformOrigin: '50% 50%' }} aria-hidden>
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
                <stop offset="1" stopColor="#f97316" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="44" fill="url(#g)" opacity="0.08" />
            <g transform="translate(100 100)" fill="#f97316" opacity="0.9">
              <path d="M0-6 L70-24 L56 8 Z" />
              <path d="M0-6 L24 70 L-8 56 Z" transform="rotate(90)" />
              <path d="M0-6 L-70 24 L-56 -8 Z" transform="rotate(180)" />
              <path d="M0-6 L-24 -70 L8 -56 Z" transform="rotate(270)" />
            </g>
            <circle cx="100" cy="100" r="10" fill="#f97316" />
          </svg>
        </div>
      </section>

      {/* Actual Content Section */}
      <div style={{ padding: '0 20px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Welcome to Our Website</h1>
        <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
          This is a sample website to demonstrate the windmill animation using GSAP and ScrollTrigger.
        </p>
        <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
          Scroll down to see the windmill animation in action.
        </p>
      </div>
    </div>
  );
}
