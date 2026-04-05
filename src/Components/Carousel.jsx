import React, {useState, useEffect} from 'react';
import {BsArrowBarLeft, BsArrowBarRight} from "react-icons/bs";

export default function Carousel({data}) {

  const [slide, setSlide] = useState(0);

  const nextSlide = () =>{
    setSlide(slide ===  data.length - 1 ? 0 :slide + 1);
  }

  const prevSlide = () =>{
    setSlide(slide === 0 ? data.length - 1 : slide - 1);
  }
  
  useEffect(() => {
  const interval = setInterval(() => {
    setSlide((prevSlide) => (prevSlide === data.length - 1 ? 0 : prevSlide + 1));
  }, 3000); // Change image every 3 seconds
  return () => clearInterval(interval); // Cleanup on unmount
}, [slide]);


  return (
    <div className='carousel'>

      <div className='carouselgradient'></div>

      <BsArrowBarLeft className='arrow arrow-left' onClick={prevSlide}/>
      {data.map((item, i) => {
        return <img src={item.src} alt={item.alt} key={i} className={slide === i ? "slide":"slide slide-hidden"}/>
      })}
      <BsArrowBarRight className='arrow arrow-right' onClick={nextSlide}/>
      
      <span className='indicators'>
        {data.map((_, i) => {
          return <button key={i} onClick={() => setSlide(i)} className={slide === i ? "indicator":"indicator indicator-inactive"}></button>
        })}
      </span>
    </div>
  );
};