import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const ProductPage = () => {
    const {id} = useParams()
    const URL = `https://dummyjson.com/products/${id}`
    const [item, setItem] = useState({})
    useEffect(() => {   
        const fetchProduct = async () => {
            try {
                const result = await fetch(URL)
                const data = await result.json()
                setItem(data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchProduct()
    }, [])
    return (
        <div>   
            <div className="">
                <Link to="/">Back to home Page</Link>
                <div className="">
                    <img src={item.thumbnail} style={{width: '100%', height: '20rem', objectFit: 'cover'}} alt="" />
                </div>
                <h1>{item.title} - &#8358;{item.price}</h1>
                <h3>{item.brand} - {item.category}</h3>
                <div>{item.description}</div>
                <div className="">
                    {item.images?.map((image, index) => (
                        <img src={image} key={index} alt="" style={{width: '10rem', margin: '0.6rem'}} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ProductPage