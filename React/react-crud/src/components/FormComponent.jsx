import React, { useState } from 'react'
import ButtonComponent from './ButtonComponent'
import { localName } from '../App'

const FormComponent = ({ updateMessage, books, setBooks, forms, setForms, aval, setAval, singleBook, cancelBookUpdate, backToDefault }) => {
    const handleForms = event => {
        setForms({
            ...forms,
            [event.target.name]: event.target.value
        })
    }
    const submitForm = event => {
        event.preventDefault()
        if (!forms.title) return updateMessage(true, 'Book title is required', 'red')
        if (!forms.author) return updateMessage(true, 'Book author is required', 'red')
        if (!forms.price) return updateMessage(true, 'Book price is required', 'red')
        if (!forms.stock) return updateMessage(true, 'Book stock is required', 'red')

        const currentData = JSON.parse(localStorage.getItem(localName))
        if (!singleBook?.id) {
            const generateId = new Date()
            const dataId = generateId.getTime()
            const data = {
                ...forms,
                id: dataId,
                aval
            }
            const finalData = [...currentData, data]
            localStorage.setItem(localName, JSON.stringify(finalData))
            setBooks([data, ...books])
            setForms({
                title: '',
                author: '',
                price: '',
                stock: ''
            })
            setAval(false)
        } else {
            // UpdateBookInStore()
            const updatedData = currentData.map((element) => {
                if (element.id === forms.id) {
                    return {
                        ...element,
                        title: forms.title,
                        author: forms.author,
                        price: forms.price,
                        stock: forms.stock,
                        aval: aval
                    }
                }
                // returns the others as null
                return element
            })
            localStorage.setItem(localName, JSON.stringify(updatedData))
            setBooks(updatedData)
            backToDefault()
        }
    }
    return (
        <form onSubmit={submitForm}>
            <div className="title">{singleBook?.id ? `Update ${singleBook.title}` : `Add new Book`} </div>
            <div className="form-container">
                <div className="">book title</div>
                <input onChange={handleForms} name="title" value={forms.title} type="text" className="input" />
            </div>
            <div className="form-container">
                <div className="">book author</div>
                <input type="text" onChange={handleForms} name="author" value={forms.author} className="input" />
            </div>
            <div className="form-container">
                <div className="">book price</div>
                <input type="number" onChange={handleForms} name="price" value={forms.price} className="input" />
            </div>
            <div className="form-container">
                <div className="">stock</div>
                <input type="number" onChange={handleForms} name="stock" value={forms.stock} className="input" />
            </div>
            <div className="form-container">
                <div className="">is avaialble?</div>
                <label>
                    <input checked={aval} value={aval} onChange={event => setAval(event.target.checked)} type="checkbox" className="" /> <span>Available</span>
                </label>
            </div>
            {singleBook?.id ? <>
                <div className="btns">
                    <ButtonComponent handleEvent={cancelBookUpdate} color="grey" title="Cancel" />
                    <ButtonComponent color="green" title="Update" />
                </div>
            </> : <ButtonComponent color="rgb(2, 13, 94)" />}
        </form>
    )
}

export default FormComponent