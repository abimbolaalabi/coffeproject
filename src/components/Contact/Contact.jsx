import React from 'react'
import "./Contact.css"

const Contact = () => {
    return (
        <div>
            <div className='contact_container'>
                <div className='textContainer'>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <i class="fa-solid fa-phone"></i>
                        <div className='subtext'>
                            <p className='number' style={{}}>
                                000 (123) 456 7890
                            </p>
                            <p className='text' style={{ color: "gray" }}>
                                A small river named Duden <br /> flows by their place and <br /> supplies.</p>
                        </div>

                    </div>

                </div>
                <div className='textContainer'>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <i class="fa-solid fa-location-crosshairs"></i>
                        <div className='subtext'>
                            <p className='number' style={{}}>
                                198 West 21th Street
                            </p>
                            <p className='text' style={{ color: "gray" }}>
                                203 Fake St. Mountain View,<br /> San Francisco, California, <br />USA
                            </p>
                        </div>

                    </div>

                </div>
                <div className='textContainer'>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <i class="fa-solid fa-phone"></i>
                        <div className='subtext'>
                            <p className='number' style={{}}>
                                Open Monday-Friday
                            </p>
                            <p className='text' style={{ color: "gray" }}>
                                8:00am - 9:00pm
                            </p>
                        </div>

                    </div>

                </div>

                <div className="bookingForm">
                    <h1>BOOK A TABLE</h1>

                    
                    <div className="inputRow">
                        <input type="text" placeholder="First Name" />
                        <input type="text" placeholder="Last Name" />
                    </div>

                    
                    <div className="inputRow">
                        <input type="date"
                            placeholder="date"/>
                        <input type="time"
                        placeholder='time'/>
                        <input type="tel" placeholder="Phone" />
                    </div>

                    
                    <div className="inputRow">
                        <textarea placeholder="Message"></textarea>
                        <button className="btnAppointment">Appointment</button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Contact
