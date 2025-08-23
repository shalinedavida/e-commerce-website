import React from 'react'
import { ArrowLeft, ArrowRight, Eye, Heart, Star } from 'lucide-react'
import Image from "next/image";


const Bestselling= () => {
  return (
    <div >
        <div><h1 className='text-red-500 ml-34  mt-17'>This month</h1></div>
        <div className='flex items-center gap-14'>
            <h1 className='font-normal md:font-bold text-3xl ml-34'>Best Selling Products</h1>
                            <div>
      <button className="bg- bg-red-700 text-white py-3  px-8  rounded-[10px] ml-200 mt-7">
                  View all 
                </button>
                    </div>
           
        </div>
        <div className='flex items-center gap-14 mt-7'>
          <div className='flex flex-col'>
                <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/northcoat.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className="p-4 text-center  ml-15">
                          <h3 className="  text-sm font-semibold text-gray-800">The North Coat</h3>
                          <p className="text-red-600 font-bold text-lg mt-1 ">
                            $120 <span className="line-through text-gray-500 text-sm ml-2">$160</span>
                          </p>
                          <div className="flex justify-center gap-1 text-yellow-500 text-sm mt-1">
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <span className="text-gray-600 ml-1">(88)</span>
                          </div>
                        </div>

                    </div> 
                      <div className='flex flex-col'>

                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/gucciduffel.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div> 
                 
                    </div>
                      <div className="p-4 text-center  ml-15">
                          <h3 className="  text-sm font-semibold text-gray-800">Gucci Duffle Bag</h3>
                          <p className="text-red-600 font-bold text-lg mt-1 ">
                            $120 <span className="line-through text-gray-500 text-sm ml-2">$160</span>
                          </p>
                          <div className="flex justify-center gap-1 text-yellow-500 text-sm mt-1">
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <span className="text-gray-600 ml-1">(88)</span>
                          </div>
                        </div>
                        </div>

                        <div className='flex flex-col'>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/cpucooler.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className="p-4 text-center  ml-15">
                          <h3 className="  text-sm font-semibold text-gray-800">RGB Liquid CPU Cooler</h3>
                          <p className="text-red-600 font-bold text-lg mt-1 ">
                            $120 <span className="line-through text-gray-500 text-sm ml-2">$160</span>
                          </p>
                          <div className="flex justify-center gap-1 text-yellow-500 text-sm mt-1">
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <span className="text-gray-600 ml-1">(88)</span>
                          </div>
                        </div>
                    </div>
                    <div className='flex flex-col'>
                     <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-200 relative overflow-hidden group mt-7">
                      <Image src="/cupboard.png" alt="iphone" width={120} height={120} />
                         <button className="bg-black text-white py-4 w-full absolute bottom-0 translate-y-16 group-hover:translate-y-0 transition-transform duration-200">
                  Add to Cart
                </button>
                <div className="absolute right-5 flex flex-col gap-3 top-4 ">
                  <Heart className="bg-white p-1 rounded-full size-8" />
                  <Eye className="bg-white p-1 rounded-full size-8" />
                </div>  
                    </div>
                     <div className="p-4 text-center  ml-15">
                          <h3 className="  text-sm font-semibold text-gray-800">Small Bookshelf</h3>
                          <p className="text-red-600 font-bold text-lg mt-1 ">
                            $120 <span className="line-through text-gray-500 text-sm ml-2">$160</span>
                          </p>
                          <div className="flex justify-center gap-1 text-yellow-500 text-sm mt-1">
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <Star color="#f9e406" />
                            <span className="text-gray-600 ml-1">(88)</span>
                          </div>
                    </div>
                    </div>
                   
        </div>
                     <div className='ml-100 mt-10'>
                        <Image src="/speaker.png" alt="iphone" width={1000} height={300}  /> 
                    </div>
            
        
    </div>
  )
}

export default Bestselling