import React, { useState } from "react";
import { Rightboxstyle } from "../../../Styles/Rightboxstyle";

const Rightbox = () => {

  const slides = [
    {
      heading: "Complete Auth Flow 1",
      paragraph:
        "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions."
    },
    {
      heading: "Complete Auth Flow 2",
      paragraph:
        "Protect your account with secure login, signup and authentication features."
    },
    {
      heading: "Complete Auth Flow 3",
      paragraph:
        "Enjoy a seamless experience with personalized settings and a clean interface."
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);


  const handlePrev = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div style={Rightboxstyle.container}>

      <button
        style={Rightboxstyle.button}
        onClick={handlePrev}
      >
        &lt;
      </button>

      <div style={Rightboxstyle.content}>

        <h3 style={Rightboxstyle.heading}>
          {slides[currentSlide].heading}
        </h3>

        <p style={Rightboxstyle.paragraph}>
          {slides[currentSlide].paragraph}
        </p>

      </div>

      <button
        style={Rightboxstyle.button}
        onClick={handleNext}
      >
        &gt;
      </button>

    
      <div style={Rightboxstyle.dots}>

        {slides.map((slide, index) => (
          <span
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={
              currentSlide === index
                ? Rightboxstyle.activeDot
                : Rightboxstyle.dot
            }
          />
        ))}

      </div>

    </div>
  );
};

export default Rightbox;