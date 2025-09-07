import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [show, setShow] = useState(false)

    useEffect(()=>{
        const run = () => {
            setShow(window.scrollY > 100)
        }

        window.addEventListener("scroll", run)
        
        return ()=>{
            window.removeEventListener("scroll", run)
        }
    }, [])

    return (
        <div>
            <div className={show? "active" : "headerWrapper"}>
                <div>
                    <p style={{ fontSize: "20px", fontWeight: "normal" }}>COFFEE</p>
                    <p style={{ display: "flex", justifyContent: "center", textAlign: "center", fontSize: "12px" }}>BLEND</p>
                </div>

            
                <div className={`header_list ${menuOpen ? 'active' : ''}`}>
                    <ul>
                        <li>HOME</li>
                        <li>MENU</li>
                        <li>SERVICES</li>
                        <li>BLOG</li>
                        <li>ABOUT</li>
                        <li style={{ display: "flex", textDecoration: "none" }}>
                            <a style={{ textDecoration: "none", color: "white" }}>SHOP</a>
                            <i className="fa-solid fa-caret-down"></i>
                        </li>
                        <li>CONTACT</li>
                        <li className='cart-icon' id="cart-icon">
                            <span className='cart-count'>
                                <i className="fa-solid fa-cart-shopping"></i>
                            </span>
                            <p className='cart-quantity'>1</p>
                        </li>
                    </ul>
                </div>

                
                <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
                    <i className="fa-solid fa-bars"></i>
                </div>
            </div>
        </div>
    );
};

export default Header;
