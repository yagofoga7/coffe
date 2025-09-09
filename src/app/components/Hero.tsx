"use client";

import "./Hero.css"; 

export function Hero() {


  return (
    <section className="hero-section">
      <div className="hero-text">
        <h1 className="hero-title">BEM-VINDOS ao</h1>
        <h2 className="hero-subtitle">Fogaça Coffee</h2>
        <p className="hero-phrase">
          Nada como um bom café para energizar o dia!
        </p>
        <p className="hero-description">
          Nossos cafés são preparados com grãos selecionados, muito carinho e aquele sabor irresistível que conquista a cada gole
        </p>
      </div>

      <div className="custom-image-container">
        <img src="/café.png" alt="bolo" />
      </div>
    </section>
  );
}
