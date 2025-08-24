import React from 'react'
import './Hero11_section.css';
const Hero11_section = () => {
  return (
    <section className='hero11_Container'>
        <div className='hero11_Texts'>
            <h2>RECENT FROM BLOG</h2>
            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
        </div>
        <div className='hero11_Cards'>
            <div className='hero11_Image'>
                    <img style={{width:"100%",height: "60%", display: "flex",cursor:"pointer"}} src="https://preview.colorlib.com/theme/coffeeblend/images/image_1.jpg" alt=""/>
                   <div className='hero11_section'>
                    <span>Sept 10, 2018</span> <span>Admin</span> <span>💬 3</span>
                    </div>
                    <h4>The Delicious Pizza</h4>
                    <p>A small river named Duden flows by their place and supplies it with the necessary regelialia</p>
             </div>
             <div className='hero11_Image'>
                    <img style={{width:"100%",height: "60%", display: "flex",cursor:"pointer"}}src="https://preview.colorlib.com/theme/coffeeblend/images/image_2.jpg" alt=""/>
                  <div className='hero11_section'> 
                    <span>Sept 10, 2018</span> <span>Admin</span> <span>💬 3</span>
                    </div>
                    <h4>The Delicious Pizza</h4>
                    <p>A small river named Duden flows by their place and supplies it with the necessary regelialia</p>
                    </div>
                <div className='hero11_Image'>
                    <img style={{width:"100%",height: "60%", display: "flex",cursor:"pointer"}}src="https://preview.colorlib.com/theme/coffeeblend/images/image_3.jpg" alt=""/>
                  <div className='hero11_section'> 
                    <span>Sept 10, 2018</span> <span>Admin</span> <span>💬 3</span>
                    </div>
                    <h4>The Delicious Pizza</h4>
                    <p>A small river named Duden flows by their place and supplies it with the necessary regelialia</p>

            </div>
            
        </div>

    </section>
  )
}

export default Hero11_section;
