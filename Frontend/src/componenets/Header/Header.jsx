import React, { useState, useEffect } from 'react'
import "./header.css"

const bannerImages = [
  // "/header_img.png",
  "/banner_1.png",
  "/banner_2.png",
  "/banner_3.png",
  "/banner_4.png",
  "/banner_5.png",
  "/banner_6.png",
  "/banner_7.png"
  
]

const Header = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className='header'>
      {/* Slides */}
      {bannerImages.map((img, index) => (
        <div
          key={index}
          className={`header-slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

    
      <div className="header-overlay" />
      {/* <div className='header-contents'>
        <h2>
          Order your <br />
          favourite food here
        </h2>

        <p>
          Choose from a diverse menu featuring a delectable array of dishes
          crafted with the finest ingredients and culinary expertise.
          Our mission is to satisfy your craving and elevate your dining
          experience, one delicious meal at a time.
        </p>

        <button>View Menu</button>
      </div> */}

      {/* Dot Indicators */}
      <div className="header-dots">
        {bannerImages.map((_, index) => (
          <span
            key={index}
            className={`header-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default Header
