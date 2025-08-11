import React from 'react'
import { assets } from '../../assets/assets'

const AppDownload = () => {
  return (
    <div id='app-download' className='app-download m-auto mt-[100px] text-[40px] text-center font-bold'>
      <p>For Better Expirence Download <br/> Tomato App </p>
      <div className='flex justify-center gap-[20px] mt-[40px] hover:scale-[1.05] transition-transform duration-500'>
        <img src={assets.play_store} className='w-[180px]' />
        <img src={assets.app_store} className='w-[180px]' />
      </div>
    </div>
  )
}
 
export default AppDownload
