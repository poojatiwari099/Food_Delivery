import React from 'react'
import "./Footer.css"
import { assests } from '../assets/assets'
const Footer = () => {
  return (
    <>
  <div className='footer' id='footer'>
  <div className="footer-content">

    <div className="footer-content-left">
      <img src={assests.logo} alt=''/>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Error fugit porro omnis dicta! Tempore
         temporibus facilis debitis voluptatibus ullam recusandae accusamus, impedit facere vel veritatiseveniet sit necessitatibus explicabo iure?
        Reiciendis, deserunt et repellat unde molestias velit recusandae voluptate, 
        non aliquam officiis aliquid nobis dignissimos magni iusto culpa natus maiores quas accusantium 
        corporis corrupti ad voluptatum necessitatibus. Cupiditate, impedit eaque.
      </p>

      <div className="footer-social-icons">
        <img src={assests.twitter} alt="" />
        <img src={assests.facebook} alt="" />
        <img src={assests.linkedin} alt="" />
      </div>
    </div>

    <div className="footer-content-right">
      <h2>COMPANY</h2>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Delivery</li>
        <li>Privacy policy</li>
      </ul>
    </div>

    <div className="footer-content-right">
      <h2>GET IN TOUCH</h2>
      <ul>
        <li>+1-212-456-7890</li>
        <li>contact@tomato.com</li>
      </ul>
    </div>

  </div>

  <hr />

  <p className="footer-copyright">
    © 2024 Tomato.com - All Rights Reserved.
  </p>
</div>

    
    </>
  )
}

export default Footer