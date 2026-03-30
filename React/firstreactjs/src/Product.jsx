import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'


/*
axios = then catch / async await

fetch = then catch / async await

synchronous
asynchronous
*/
const Product = () => {
  const [items, setItems] = useState({})
  const [errmsg, setErrmessage] = useState('')
  const [page, setPage] = useState(0)
  // useEffect hook
  useEffect(() => {
    const URL = `https://dummyjson.com/products?limit=${10}&skip=${page}`
    const fetchProduct = async () => {
      try {
        const result = await fetch(URL)
        const data = await result.json()
        setItems(data)
      } catch (error) {
        setErrmessage('something went wrong')
      }
    }
    fetchProduct()
  }, [page])

  const NextPage = () => {
    if(page > 100) {
      return setPage(0)
    }
    return setPage(prev => prev + 50)
  }
  return (
    <div>
      {(items?.products) ?
        <div className="">
          <h1>{items.limit} out of {items.total} products</h1>
          <button onClick={NextPage}>next</button>
          <table width="100%" border="1">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Brand</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.products?.map((data, index) => (
                <tr key={index} className="">
                  <td><img src={data.thumbnail} style={{width: '5rem'}} alt="" /></td>
                  <td><div className="">{data.title}</div></td>
                  <td><div className="">{data.brand}</div></td>
                  <td> <Link to={`/product/${data.id}`}>view more</Link> </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div> :
        <div className="">{errmsg}</div>
      }
    </div>
  )
}

export default Product
 // axios then and catch
      // axios.get(URL)
      //   .then((result) => {
      //     setItems(result.data)
      //   })
      //   .catch((error) => {
      //     setErrmessage(`${error.message}`)
      //   })

      // axios async and await
      // try {
      //   const result = await axios.get(URL)
      //   setItems(result.data)
      // } catch(error) {
      //   setErrmessage(`${error.message}`)
      // }

      //  fetch(URL)
      // .then((result) => result.json())
      // .then((data) => setItems(data))
      // .catch((error) => setErrmessage('something went wrong'))