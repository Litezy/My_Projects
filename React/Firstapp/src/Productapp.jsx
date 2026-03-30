import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'


const Productapp = () => {

 
  const [item, setItem] = useState({})
  const [errormsg, setErrormsg] = useState('')
  const [page, setPage] = useState(0)
  const [limit, setLimit] = useState(10)

  useEffect(() => {
    const URL = `https://dummyjson.com/products?limit=${10}&skip=${page}`
    const fetchdata = async () => {
      try {
        const res = await fetch(URL)
        const data = await res.json()
        setItem(data)
        console.log(data)
      }
      catch {
        setErrormsg('Something went wrong')
      }
    }
    fetchdata()
  }, [page, limit])

  const Nextpage = () => {
    if (page > 100) {
      return setPage(0)
    }
    setLimit(prev => prev +10)
      return setPage(prev => prev + 10) 
    } 
  
    const Backpage = ()=>{
      if(page < 100){
        return setPage(prev => prev -10)
      }
      return setPage(0)
    }
  return (
    <div>
      {(item.products) ?
        <div>
          <h1>{item.limit} of {item.total} products </h1>
          <table width="100%" border="1">
            <thead>
              <tr>
                <td>Images</td>
                <td>Title</td>
                <td>Brand</td>
                <td>View More</td>
              </tr>
            </thead>
            <tbody>
              {item.products?.map((data, index) => (
                <tr key={index}>
                  <td><img src={data.thumbnail} style={{ width: '5rem' }} alt="" /></td>
                  <td><div>{data.title}</div></td>
                  <td><div>{data.brand}</div></td>
                  <td><Link to={`/viewmore/${data.id}`}>viewmore</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={Nextpage}>Next</button>
          <button onClick={Backpage}>Prev</button>
        </div> :
        <div>{errormsg}</div>
      }
    </div>
  )
}
export default Productapp