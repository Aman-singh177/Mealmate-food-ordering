import React from 'react'
import './Header.css';

const Header = () => {
  return(
    <div className="header h-[34vw] relative bg-contain bg-no-repeat "
    style={{ backgroundImage: "url('/header_img.png')" }}>
        <div className="header-contents absolute flex flex-col items-start gap-[1vw]
                    max-w-1/2 bottom-[10%] left-[4vw] animate-fadein max-[1050px]:max-w-[45%] max-[750px]:max-w-[55%]"> 
            <h2 className='text-5xl font-bold mb-4 text-white max-[750px]:text-2xl'>Order Your <br></br>favourite food here</h2>
            <p className='text-[1.2vw] text-white max-[750px]:hidden'> recusandae esse ipsam iure laboriosam provident adipisci sit saepe error repellendus? Qui assumenda <br></br> eligendi ipsa sed voluptas temporibus</p>
            <button className='bg-blue-500 text-white px-4 py-2 rounded-[10px] max-[750px]:py-[2vw] max-[750px]:px-[4vw]'>View Menu</button>
        </div>
    </div>
  )
}

export default Header
