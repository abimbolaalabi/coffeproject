import React from 'react'
import "./Background.css"
import Header from '../Header/Header'
import Button from '../Button/Button'

const Background = () => {
    return (
        <div>
            <div className='bg'>
                <Header />
                <div className='heading'>
                    <div className='sub_heading'>
                        <span >Welcome</span>
                        <div>

                            <h1>The Best Coffee Testing Experience</h1>
                            <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
                            <div className='btnSec'>
                                <Button text="Order Now" className="firstBtn" />
                                <Button text="View Menu" className="secondBtn" />
                            </div>
                            <div className="icons">
                                <i className="fa-regular fa-circle-dot" style={{color:"white"}}></i>
                                <i className="fa-regular fa-circle-dot" style={{color:"#8a898c"}}></i>
                                <i className="fa-regular fa-circle-dot" style={{color:"#8a898c"}}></i>
                            </div>


                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Background
