import React from 'react'
import { ArrowLeft, ArrowRight, Eye, Heart } from 'lucide-react'
import Image from "next/image";


const Newarrivals= () => {
  return (
    <div >
        <div><h1 className='text-red-500 ml-34  mt-17'>Featured</h1></div>
        <div className='flex items-center gap-14'>
            <h1 className='font-normal md:font-bold text-3xl ml-34'>New Arrival</h1>
              
        </div>
        <div className='flex items-center gap-4 mt-7'>
                      <div className=" w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7 ml-70">
                      <Image src="/ps5.png" alt="iphone" width={700} height={500} />
                    </div>
                      <div className=" w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/womenscollections.png" alt="iphone" width={150} height={100} />
                    </div>
                      <div className="  w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/smallspeakers.png" alt="iphone" width={150} height={100} />
                    </div>
                      <div className=" w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/gucciperfume.png" alt="iphone" width={150} height={100} />
                    </div>            
        </div>
        <div className='flex items-center gap-17 mt-7'>
           <div className=" w-60 h-60 items-center  bg-gray-100 relative overflow-hidden group mt-7 ml-130 ">
                      <Image src="/Services.png" alt="iphone" width={90} height={100} />
                      <h1 className='font-bold mt-7'>FREE AND FAST DELIVERY</h1>
                      <p>Free delivery for all orders above $140</p>
                    </div>
                      <div className="  w-60 h-60 items-center  bg-gray-100 relative overflow-hidden group mt-7 ">
                      <Image src="/serviceone.png" alt="iphone" width={90} height={100} />
                      <h1 className='font-bold mt-7'>24/7 CUSTOMER SERVICE</h1>
                      <p>Friendly 24/7 Customer support</p>
                    </div>
                      <div className=" w-60 h-60 items-center  bg-gray-100 relative overflow-hidden group  mt-7">
                      <Image src="/servicetwo.png" alt="iphone" width={90} height={100} />
                      <h1 className='font-bold mt-7'>MONEY BACK GUARANTEE</h1>
                      <p>We return money within  30 days</p>
                    </div>

        </div>
        
    </div>
  )
}

export default Newarrivals