import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'


const Viewmore = () => {
    const { id } = useParams()
    const URL = `https://dummyjson.com/products/${id}`
    const [item, setItem] = useState({})
    useEffect(() => {
        const fetchurl = async () => {
            try {
                const res = await fetch(URL)
                const data = await res.json()
                setItem(data)
                console.log(data)
            } catch {
                console.log('error')
            }
        }
        fetchurl()
    }, [])

    return (
        <div>
            <div className="first-div">
                <Link  to='/'>back to home page</Link>
                <div><img src={item.thumbnail} style={{ width: '100%', height: '20rem', marginTop: '2rem', objectFit: 'contain' }} alt="" /></div>
                <h1>{item.title} &#8358; {item.price}</h1>
                <h3>{item.brand} - {item.category}</h3>
                <div>{item.description}</div>
                <div>{item.images?.map((image, index) => (
                    <img src={image} key={index} style={{ width: '10rem', margin: '0.6rem' }} alt="" />
                ))}</div>
            </div>
        </div>
    )
}

export default Viewmore