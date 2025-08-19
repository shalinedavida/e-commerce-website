import { ArrowLeft, ArrowRight, Eye, Heart } from 'lucide-react'
import React from 'react'
import Image from "next/image";


const Flashsales= () => {
  return (
    <div >
        <div><h1 className='text-red-500 ml-34  mt-17'>Today's</h1></div>
        <div className='flex items-center gap-14'>
            <h1 className='font-normal md:font-bold text-3xl ml-34'>Flash Sales</h1>
            <span>Days <span className='font-normal md:font-bold text-3xl '><br/>:03</span></span>
            <span>Hours <span className='font-normal md:font-bold text-3xl '><br/>:23</span></span>
            <span>Minutes<span className='font-normal md:font-bold text-3xl '><br/>:19</span></span>
            <span>Seconds <span className='font-normal md:font-bold text-3xl '><br/>:56</span></span>
            <div className='flex items-center gap-4 ml-80'><ArrowLeft/><ArrowRight/></div>  
        </div>
        <div className='flex items-center gap-14 mt-7'>
                <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/ps.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute top-4 left-4 bg-red-600 text-white px-2 rounded-sm">
                  <p>-40%</p>
                </div>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/keyboard.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute top-4 left-4 bg-red-600 text-white px-2 rounded-sm">
                  <p>-35%</p>
                </div>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/monitor.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute top-4 left-4 bg-red-600 text-white px-2 rounded-sm">
                  <p>-30%</p>
                </div>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/greychair.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute top-4 left-4 bg-red-600 text-white px-2 rounded-sm">
                  <p>-25%</p>
                </div>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
            
        </div>
                       <div>
      <button className="bg- bg-red-700 text-white py-3  px-8  rounded-[10px] ml-200 mt-7">
                  View all Products
                </button>
                    </div>
        
    </div>
  )
}

export default Flashsales