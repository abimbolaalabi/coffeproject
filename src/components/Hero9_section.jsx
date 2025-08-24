import React from 'react'
import './Hero9_section.css'
const Hero9_section = () => {
  return (
    <section className='hero9_Container'>
        <div className='hero9_Texts'>
            <h4>Discover</h4> 
           <h2>OUR PRODUCTS</h2>
           <p>Far far away, behind the word mountains, far from the countries Vokalia and <br/> 
           Consonantia, there live the blind texts.</p>
        </div>
        <div className='hero9_Items'> 
            <ul className='hero9_lists'>
                <li className='list1'>Main Dish</li>
                <li className='list2'>Drinks</li>
                <li className='list3'>Desserts</li>
            </ul>
        </div>
        <div className='hero9_Cards'>
            <div className='hero9_Image'>
                <div className='hero9_section'>
                     <img style={{width:"100%",height: "60%", display: "flex",cursor:"pointer"}}src="https://preview.colorlib.com/theme/coffeeblend/images/dish-1.jpg" alt=""/>
                <h3>GRILLED BEEF</h3>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.</p>
                <span>$2.90</span>
                 <button className='hero9_Btn'>Add to Cart</button>
                </div>
                <div className='hero9_section'>
                     <img style={{width:"100%",height: "60%", display: "flex",cursor:"pointer"}}src="https://preview.colorlib.com/theme/coffeeblend/images/dish-2.jpg" alt=""/>
                <h3>GRILLED BEEF</h3>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.</p>
                <span>$2.90</span>
                 <button className='hero9_Btn'>Add to Cart</button>
                </div>
                <div className='hero9_section'>
                     <img style={{width:"100%", height: "60%", display: "flex",cursor:"pointer"}}src="https://preview.colorlib.com/theme/coffeeblend/images/dish-3.jpg" alt=""/>
                <h3>GRILLED BEEF</h3>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.</p>
                <span>$2.90</span>
                 <button className='hero9_Btn'>Add to Cart</button>
                </div>

            </div>
        </div>

    </section>
  )
}

export default Hero9_section;
