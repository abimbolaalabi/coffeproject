import React from 'react'
import './Footer_section.css'

const Footer_section = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section about" style={{ color: "gray"}}>
          <h3>ABOUT US</h3>
          <p>
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts.
          </p>
          <div className="social-icons">

            <a href=""><i class="fa-brands fa-twitter" style={{width:"60px",cursor:"pointer"}}></i></a>
            <a href=""><i class="fa-brands fa-facebook" style={{width:"60px",cursor:"pointer"}}></i></a>
            <a href=""><i class="fa-brands fa-instagram" style={{width:"60px",cursor:"pointer"}}></i></a>
           
          </div>
        </div>
         <div className="footer-section recent-blog">
          <h3>RECENT BLOG</h3>
          <div className="blog-item">
            <img style={{width:"40%",height: "30%", display: "flex",cursor:"pointer"}}src="https://preview.colorlib.com/theme/coffeeblend/images/image_1.jpg" alt=""/>
            <div>
              <h4>Even the all-powerful Pointing has no control about</h4>
              <p>📅 Sept 15, 2018 &nbsp; 👤 Admin &nbsp; 💬 19</p>
            </div>
          </div>
          <div className="blog-item">
            <img style={{width:"40%",height: "30%", display: "flex",cursor:"pointer"}}src="https://preview.colorlib.com/theme/coffeeblend/images/image_2.jpg" alt=""/>
            <div>
              <h4>Even the all-powerful Pointing has no control about</h4>
              <p>📅 Sept 15, 2018 &nbsp; 👤 Admin &nbsp; 💬 19</p>
            </div>
          </div>
        </div>
         <div className="footer-section services" style={{ color: "gray"}}>
          <h3>SERVICES</h3>
          <ul>
            <li>Cooked</li>
            <li>Deliver</li>
            <li>Quality Foods</li>
            <li>Mixed</li>
          </ul>
        </div>

        <div className="footer-section contact">
          <h3>HAVE A QUESTIONS?</h3>
          <p style={{ color: "gray"}}><i class="fa-solid fa-location-dot" style={{width:"10%",height: "10%", display: "flex",cursor:"pointer "}}></i> 203 Fake St. Mountain View, San Francisco, California, USA</p>
          <p> <i class="fa-solid fa-phone" style={{width:"10%",height: "10%", display: "flex",cursor:"pointer"}}></i> +2 392 3929 210</p>
          <p> <i class="fa-solid fa-envelope" style={{width:"10%",height: "10%", display: "flex",cursor:"pointer"}}></i>info@yourdomain.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p style={{ color: "gray"}}>Copyright ©2025 All rights reserved | This template is made with ❤ by Colorlib</p>
      </div>
    </footer>
  );
};

  


export default Footer_section;
