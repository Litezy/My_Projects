import React, { useState } from 'react'
import { SlEnvolope } from 'react-icons/sl'
import PopOut from './PopOut'

const plans = [
    {
        title: 'starter plan'
    },
    {
        title: 'bigger plan'
    },
    {
        title: 'investor plan'
    },
    {
        title: 'premium plan'
    },
    {
        title: 'enterprise plan'
    },
]
const PlanSection = () => {
    const [view, setView] = useState(false)
    return (
        <>
       {view === true && <PopOut closeView={() => setView(!view)} />}
            <div className='bg-slate-200 py-10'>
                <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((item, index) => (
                        <div key={index} className="bg-white rounded-xl hover:-translate-y-7 transition-all hover:shadow-xl">
                            <div className="bg-sky-600 rounded-tr-xl rounded-tl-xl flex items-center justify-center gap-3 flex-col py-6 capitalize">
                                <SlEnvolope className='text-6xl text-orange-300' />
                                <div className="text-3xl text-blue-200 font-medium">{item.title}</div>
                            </div>
                            {new Array(5).fill().map((data, nums) => ( 
                                <div key={nums} className="grid grid-cols-2 py-2 px-4">
                                    <div className="text-semibold capitalize">duration</div>
                                    <div className="text-right">50 days</div>
                                </div>
                            ))}
                            <div className="w-fit ml-auto px-10 pb-8 pt-3">
                                <button onClick={() => setView(!view)} className="bg-blue-600 py-3 px-5 rounded-full capitalize shadow-xl hover:bg-orange-600 text-white">purchase now</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default PlanSection