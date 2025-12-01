import React from "react";
import exchange_icon from "../assets/exchange_icon.png";
import quality_icon from "../assets/quality_icon.png";
import support_img from "../assets/support_img.png";
import "./OurPolicy.css";
const OurPolicy = () => {
  return (
    <div className="our-policy">
      <div className="policy-1">
        <img src={exchange_icon}></img>
        <h3>Easy Exchange Policy</h3>
        <p>We offer hassle free exchange policy</p>
      </div>
      <div className="policy-2">
        <img src={quality_icon}></img>
        <h3>7 Days Return Policy</h3>
        <p>We provide 7 days free return policy</p>
      </div>
        <div className="policy-3">
<img src={support_img}></img>
        <h3>Best customer support</h3>
        <p>we provide 24/7 customer support</p>
    </div>
    </div>
  );
};

export default OurPolicy;
