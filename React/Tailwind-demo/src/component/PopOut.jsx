import React, { useEffect, useRef } from 'react'
import { SlCheck } from 'react-icons/sl'

const PopOut = ({closeView}) => {
    // useRef() = document.querySelector
    const togglediv = useRef()
    useEffect(() => {
        if(togglediv) {
            window.addEventListener('click', (event) => {
                if(togglediv.current !== null) {
                    if(!togglediv.current.contains(event.target)) {
                        closeView()
                    }
                }
            }, true)
        }
    }, [])
  return (
    <div className='fixed top-0 left-0 w-full z-10 h-screen bg-black/30 backdrop-blur-sm flex items-center justify-center'>
        <div ref={togglediv} className="bg-white shadow pops w-full max-w-lg px-4 py-10 rounded-lg">
            <div className="flex items-center justify-center flex-col gap-6">
                <SlCheck className='text-7xl text-green-600' />
                <div className="">Plan Successfully Purchased!.</div>
            </div>
        </div>
    </div>
  )
}

export default PopOut