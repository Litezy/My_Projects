import React from 'react'
import Button from './Button'

const Books = ({item, handleDelete, handleUpdate}) => {


    return (
        <div className='book-lib'>
                <div className="lib">
                    <div className="">Title</div>
                    <div className="">{item.title}</div>
                </div>
                <div className="lib">
                    <div className="">Author</div>
                    <div className="">{item.author}</div>
                </div>
                <div className="lib">
                    <div className="">Price</div>
                    <div className="">{item.price}</div>
                </div>
                <div className="lib">
                    <div className="">Stock</div>
                    <div className="">{item.stock}</div>
                </div>
                <div className="lib">
                    <div className="">Available</div>
                    <div className="">{item.avail ? 'In stock' : 'Out of stock'}</div>
                </div>
          
           <div className="updel">
             <Button handlefunc={() => handleUpdate(item)} color={'green'} title='Update'/>
             <Button handlefunc={() => handleDelete(item.id)} color={'red'} title='Delete'/>
           </div>
        </div>
    )
}

export default Books