import React, { useEffect, useRef } from "react";
import "./CircularAnimation.css";

const CircularAnimation = () => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let angle = 0;
    const radius = 100; // Radius of the circular path

    const animate = () => {
      angle += 0.02; // Adjust speed by changing this value
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      element.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <div className="animation-container">
      <div className="logo">Logo</div>
      <div className="moving-element" ref={elementRef}></div>
    </div>
  );
};

export default CircularAnimation;