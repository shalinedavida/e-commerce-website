import { ArrowLeft, ArrowRight, Eye, Heart } from 'lucide-react'
import React from 'react'
import Image from "next/image";


const Products= () => {
  return (
    <div >
        <div><h1 className='text-red-500 ml-34  mt-17'>Our Products</h1></div>
        <div className='flex items-center gap-14'>
            <h1 className='font-normal md:font-bold text-3xl ml-34'>Explore Our Products</h1>
            <div className='flex items-center gap-4 ml-80'><ArrowLeft/><ArrowRight/></div> 
        </div>
        <div className='flex items-center gap-14 mt-7'>
                <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/dogfood.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/canon.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/gaminglaptop.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/curology.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
            
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
            
        </div>
        <div className='flex items-center gap-14 mt-7'>
                <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/toycar.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/soccercleats.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/gamepad.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/satinjacket.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
            
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
            
        </div>
                       <div>
      <button className="bg- bg-red-700 text-white py-3  px-8  rounded-[10px] ml-200 mt-12">
                  View all Products
                </button>
                    </div>
        
    </div>
  )
}

export default Products