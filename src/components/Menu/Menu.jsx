import React from 'react'
import './Menu.css'
import Button from '../Button/Button'

const Menu = () => {
    return (
        <div>
            <div className='menuWrapper'>
                <div className='menuPart'>
                    <div className='subMenuPart'>
                        <div className='menuHeader'>
                          <span>Dicover</span>
                        <h1>OUR MENU</h1>
                        </div>
                        

                        <div className='menu'>
                            <p>
                                Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.
                            </p>
                        </div>
                    <Button text="View Full Menu" className="btnMenu"/>
                    </div>
                    <div>
                        <div className='imgWrapper'style={{display:"flex",flexWrap:"wrap", padding: "10px"}}>
                            <div className='firstImg'> 
                                <img src="https://preview.colorlib.com/theme/coffeeblend/images/menu-1.jpg" alt="" />
                                <img src="https://preview.colorlib.com/theme/coffeeblend/images/menu-3.jpg" alt="" />
                            </div>
                            <div className='secondImg'>
                                <img src="https://preview.colorlib.com/theme/coffeeblend/images/menu-2.jpg" alt="" />
                                <img src="https://preview.colorlib.com/theme/coffeeblend/images/menu-4.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Menu
