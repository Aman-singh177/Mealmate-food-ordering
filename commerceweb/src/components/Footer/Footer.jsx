import React from 'react'
import { assets } from '../../assets/assets'

const Footer = () => {
  return ( 
    <div id='footer' className="footer mt-[150px] bg-[#323232] flex flex-col items-center gap-[20px] pt-[80px] text-[white] py-[20px] px-[8vw]">
        <div className="footer-content w-full grid grid-cols-[2fr_1fr_1fr] gap-[80px] max-[750px]:flex max-[750px]:flex-col max-[750px]:gap-[35px]">
            <div className="footer-content-left flex flex-col items-start gap-[20px]">
                <img src={assets.logo} alt='' />
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. fugiat ad eum accusamus impedit rem atque deleniti aliquam quia?</p>
                <div className="footer-social-icons w-[40px] flex mr-[15px]">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2 className='text-[24px] font-bold mb-2 text[white]'>COMPANY</h2>
                <ul className='cursor-pointer'>
                    <li className='mb-[10px]'>Home</li>
                    <li className='mb-[10px]'>About us</li>
                    <li className='mb-[10px]'>Delivery</li>
                    <li className='mb-[10px]'>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>Get In Touch</h2>
                <ul className='cursor-pointer'>
                    <li>+91 78923423456</li>
                    <li>contact@fooddeals.com</li> 
                </ul>
            </div>
        </div>  
        <hr className='w-full my-[20px] bg-gray-900 ' />
        <p className="footer-copyright max-[750px]:text-center">Copyright Revered . ALL right are reserved</p>
    </div>
  )
}

export default Footer
