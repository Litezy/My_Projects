import React, { useEffect, useState } from 'react'
import Books from './Components/Books'
import Notify from './Components/Notify'
import Formcomponent from './Components/Formcomponent'

export const localName = 'bookings'
const App = () => {
  const [singlebook, setSinglebook] = useState({})
  const LocalBooks = JSON.parse(localStorage.getItem(localName))
  const [books, setBooks] = useState(LocalBooks || [])
  const [avail, setAvail] = useState(false)
  const [message, setMessage] = useState({
    status: false,
    text: '',
    color: ''
  })

  const [forms, setForms] =useState({
    title:'',
    author:'',
    price:'',
    stock:''
  })


  useEffect(() => {
    if(!LocalBooks){
      localStorage.setItem(localName, JSON.stringify([]))
    }
  }, [])
  

  const updatemessage = (status, text, color) => {
    setMessage({
      status: status,
      text: text,
      color: color
    })
  }
 const time = () => {
    if (message.status) {
      setMessage({
        ...message,
        status: false
      })
    }}

    setTimeout(time, 2000)

const handleDelete = (id) =>{
  const localData = JSON.parse(localStorage.getItem(localName))
  const findByIndex = localData.find((item) => item.id === id)
  if(findByIndex){
    const filterdata = localData.filter((item) => item.id !== id)
    localStorage.setItem(localName, JSON.stringify(filterdata))
    setBooks(filterdata)
  }
} 
const handleUpdate = (item) => {
  setForms({
    title: item.title,
    author: item.author,
    price: item.price,
    stock: item.stock,
    id: item.id
   })
   setAvail(item.avail)
   setSinglebook(item)
}
const handleCancel = () =>{
  setForms({
    title:'',
    author:'',
    price:'',
    stock:''
  })
  setAvail(false)
  setSinglebook({})
}

    return (
      <>
        {message.status && <Notify
          text={message.text}
          color={message.color}
          closeView={() => setMessage({ ...message, status: false })} />}
        <div className='head-div'>
          <div className="">
            <Formcomponent 
            forms={forms}
            setForms={setForms}
            avail={avail}
            setAvail={setAvail}
            books={books}
            singlebook={singlebook}
            setBooks={setBooks}
            updateMessage={updatemessage} 
            backToDefault={handleCancel}
            handleCancel={handleCancel}/>
            
          </div>
          <div className="">
          <div className="head-lib">Library</div>
            {books.map((item,index)=>(
              <Books
              item={item}
              key={index} 
              handleDelete={handleDelete}
              handleUpdate={handleUpdate}/>
            ))}
          </div>

        </div >
      </>
    )
  }

  export default App