import React from "react";
import "./Hero.css";
import hero_img from "../assets/hero_img.png";
const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-text">
        <div className="div">
          <div className="hero-div"></div>
          <p>OUR BESTSELLERS</p>
        </div>

        <div className="hero-text-heading">
          <p>Latest Arrivals</p>
        </div>
      </div>
      <div className="hero-image">
        <img src={hero_img} alt="" />
      </div>
    </div>
  );
};

export default Hero;
