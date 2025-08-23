import React from 'react'
import { ArrowLeft, ArrowRight, Eye, Heart } from 'lucide-react'
import Image from "next/image";


const Categories= () => {
  return (
    <div >
        <div><h1 className='text-red-500 ml-34  mt-17'>Categories</h1></div>
        <div className='flex items-center gap-14'>
            <h1 className='font-normal md:font-bold text-3xl ml-34'>Browse by Category</h1>
            <div className='flex items-center gap-4 ml-80'><ArrowLeft/><ArrowRight/></div>  
        </div>
        <div className='flex items-center gap-4 mt-7'>
          
                <div className=" ml-34 w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/categoryPhone.png" alt="iphone" width={150} height={100} />
                    </div>
                      <div className=" w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/computers.png" alt="iphone" width={150} height={100} />
                    </div>
                      <div className=" w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/smartwatch.png" alt="iphone" width={150} height={100} />
                    </div>
                      <div className="  w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/camera.png" alt="iphone" width={150} height={100} />
                    </div>
                      <div className=" w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/headphones.png" alt="iphone" width={150} height={100} />
                    </div>
                      <div className=" mr-34 w-60 h-60 items-center flex justify-center bg-gray-100 relative overflow-hidden group mt-7">
                      <Image src="/gaming.png" alt="iphone" width={150} height={100} />
                    </div>
                     
            
        </div>
        
    </div>
  )
}

export default Categories