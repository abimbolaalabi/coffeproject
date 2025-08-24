import React from 'react'
import './Hero12_section.css'
const Hero12_section = () => {
  return (
//    <section className='hero12_Container'>
//     <div className='hero12_Texts'>
//      <div className='hero12_Items'>
//         <img src="https://maps.gstatic.com/mapfiles/api-3/images/icon_error.png" alt=""/>
//         <h3>Oops! Something went wrong.</h3>
//         <p>This page didn't load Google Maps correctly. See the JavaScript console for technical details.</p>
//     </div>
//         {/* <img src="https://preview.colorlib.com/theme/coffeeblend/images/bg_4.jpg" alt="" /> */}
//         <div className='hero10_Form'>
//             <h2>
//                 Book a Table
//             </h2>
//             <div className="bookForm">
//             <input type="text" placeholder='FirstName'/>
//             <input type="text" placeholder='LastName'/>
//             </div>
//             <div className='bookForm'>
//                 <input type="date"  placeholder='Date' onFocus="{this.type='date'}" onBlur="{this.type='text'}"/>
//                 <input type="time" />
//                 <input type="tel" placeholder='Phone'/>
//             </div>
//             <div className='bookForm'>
//              <textarea placeholder="Message"></textarea>
//              <button className='btnAppoint'>Appointment</button>
//             </div>
//         </div>
//     </div>
//    </section>

<section className="hero12_Container">
  <div className="hero12_Content">
    
    <div className="hero12_Map">
      <div className="hero12_Items">
        <img
          src="https://maps.gstatic.com/mapfiles/api-3/images/icon_error.png"
          alt="Error icon"/>
        <h3>Oops! Something went wrong.</h3>
        <p>
          This page didn't load Google Maps correctly. See the JavaScript console for
          technical details.
        </p>
      </div>
    </div>

     
    <div className="hero10_Form">
      <h2>Book a Table</h2>

      <div className="bookForm">
        <input type="text" placeholder="First Name"/>
        <input type="text" placeholder="Last Name"/>
      </div>

      <div className="bookForm">
        <input type="date" placeholder="Date"/>
        <input type="time" placeholder="Time"/>
        <input type="tel" placeholder="Phone"/>
      </div>

      <div className="bookForm">
        <textarea placeholder="Message"></textarea>
       <button className="btnAppoint">Appointment</button>
      </div>
    </div>
  </div>
</section>
  )
}

export default Hero12_section
