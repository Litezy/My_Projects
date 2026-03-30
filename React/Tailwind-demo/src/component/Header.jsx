import React, { useState } from 'react'
import logo from '../assets/images/logo.png'
import { SlMenu } from 'react-icons/sl'
import {FaTimes} from 'react-icons/fa'

const links = [
    {
        title: 'home',
        url: ''
    },
    {
        title: 'service',
        url: ''
    },
    {
        title: 'contact',
        url: ''
    },
    {
        title: 'about',
        url: ''
    },
    {
        title: 'portfolio',
        url: ''
    },
]
const Header = () => {
    const [view, setView] = useState(false)
    const Icon = view ? FaTimes : SlMenu
    return (
        <div className='bg-white shadow-xl'>
            <div className="flex items-center justify-between w-11/12 mx-auto py-2">
                <div className="flex items-center gap-1">
                    <img src={logo} alt="" className="w-10 md:w-[4.5rem]" />
                    <div className="capitalize font-bold text-blue-700 text-3xl italic">web<span className="text-orange-400">vitals</span> </div>
                </div>
                <div className="hidden md:flex items-center">
                    {links.map((item, index) => (
                        <div key={index} className="py-3 px-4 capitalize font-medium cursor-pointer hover:bg-orange-400 rounded-md transition-all hover:text-orange-100 hover:shadow-xl">{item.title}</div>
                    ))}
                </div>
                <div className="md:hidden">
                    <Icon className='cursor-pointer' onClick={() => setView(!view)} />
                </div>
            </div>
            {view === true && <div className="md:hidden">
                <div className="pt-10">
                    {links.map((item, index) => (
                        <div key={index} className="py-3 px-4 capitalize font-medium cursor-pointer hover:bg-orange-400 rounded-md transition-all hover:text-orange-100 hover:shadow-xl">{item.title}</div>
                    ))}
                </div>
            </div>}
        </div>
    )
}

export default Header