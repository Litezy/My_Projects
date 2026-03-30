import React from 'react'
import bannerImage from '../assets/images/img2.png'

const Banner = () => {
  return (
    <div className='relative overflow-hidden'>
    <div className="absolute shadow-md -top-28 -left-20 w-[100vw] md:w-[50vw] h-[90vh] md:h-[100vh] rounded-full bg-slate-200/80"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 w-11/12 mx-auto relative">
            <div className="flex items-start flex-col justify-center gap-10">
                <h1 className="text-6xl font-semibold text-slate-600">welcome onboard</h1>
                <div className=" text-zinc-600 text-lg"> Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur optio, necessitatibus corrupti possimus consectetur </div>
                <div className="border-2 border-red-600 shadow-xl relative w-44 h-16">
                    <div className="bg-orange-500 text-lg text-white capitalize h-16 font-medium hover:-mt-3 shadow-xl transition-all hover:-ml-4 py-4 w-44 text-center">get started</div>
                </div>
            </div>
            <div className="py-10">
                <img src={bannerImage} alt="" className="w-3/4 mx-auto" />
            </div>
        </div>
    </div>
  ) 
}

export default Banner