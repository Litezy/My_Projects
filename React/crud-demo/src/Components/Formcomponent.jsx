import React, { useState } from 'react'
import Button from './Button'
import Books from './Books'
import { localName } from '../App'

const Formcomponent = ({ updateMessage, backToDefault, forms, setForms, handleCancel, avail, setAvail, books, setBooks, handleUpdate,singlebook }) => {

  const handleForms = (e) => {
    setForms({
      ...forms,
      [e.target.name]: [e.target.value]
    })
  }
  const submitForm = event => {
    event.preventDefault()
    if (!forms.title) return updateMessage(true, 'Book title is required', 'red')
    if (!forms.author) return updateMessage(true, 'Book author is required', 'red')
    if (!forms.price) return updateMessage(true, 'Book price is required', 'red')
    if (!forms.stock) return updateMessage(true, 'Book stock is required', 'red')
    { avail ? setAvail(true) : setAvail(false) }
   const currentData = JSON.parse(localStorage.getItem(localName))
      if(!singlebook?.id){
        const generateId = new Date()
        const dataId = generateId.getTime()
        const data = {
          ...forms,
          id: dataId,
          avail
        }
        currentData.push(data)
        localStorage.setItem(localName, JSON.stringify(currentData))
        setBooks([data, ...books])
        setForms({
          title: '',
          author: '',
          price: '',
          stock: ''
        })
        setAvail(false)
      }
      else{
        const updatedData = currentData.map((element) => {
          if(element.id === forms.id){
            return {...element,
              title: forms.title,
              author: forms.author,
              price: forms.price,
              stock: forms.stock,
              avail: avail
            }
          }
          return element
        })
        localStorage.setItem(localName, JSON.stringify(updatedData))
        setBooks(updatedData)
        backToDefault()
      }
  }
  return (
    <div className='new'>
      <h2>{singlebook?.id ? `Update ${singlebook.title} ` : `Add new Book`}</h2>
      <form className='form-book' onSubmit={submitForm}>
        <div className="book-div">
          <label >book title</label> <br />
          <input onChange={handleForms} name='title' value={forms.title} type="text" />
        </div>
        <div className="book-div">
          <label >Author</label> <br />
          <input onChange={handleForms} name='author' value={forms.author} type="text" />
        </div>
        <div className="book-div">
          <label >Price</label> <br />
          <input onChange={handleForms} name='price' value={forms.price} type="number" />
        </div>
        <div className="book-div">
          <label >Stock</label> <br />
          <input onChange={handleForms} name='stock' value={forms.stock} type="number" />
        </div>
        <div className="book-div">
          <div >Is Available?</div> <br />
          <label>
            <input className='inn' checked={avail} value={avail} onChange={event => setAvail(event.target.checked)} type="checkbox" /> <span>Available</span>
          </label>
        </div>
       {singlebook?.id ? <div className='btn-form'>
       <Button handlefunc={handleCancel} color={'navy'} title='Cancel'/>
       <Button color={'grey'} title='Update'/>
       </div>:  
       <Button color="rgb(2, 13, 94)" />}
      </form>
    </div>
  )
}

export default Formcomponent