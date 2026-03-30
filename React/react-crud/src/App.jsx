import { useEffect, useState } from "react"
import BooksComponents from "./components/BooksComponents"
import FormComponent from "./components/FormComponent"
import NotifyComponent from "./components/NotifyComponent"

export const localName = 'books'
const App = () => {
  const [singleBook, setSingleBook] = useState({})
  const [forms, setForms] = useState({
      title: '',
      author: '',
      price: '',
      stock: ''
  })
  const [aval, setAval] = useState(false)
  const LocalBooks = JSON.parse(localStorage.getItem(localName))
  const [books, setBooks] = useState(LocalBooks || [])
  const [message, setMessage] = useState({
    status: false,
    text: '',
    color: ''
  })
  useEffect(() => {
    if (!LocalBooks) {
      localStorage.setItem(localName, JSON.stringify([]))
    }
  }, [])
  const updateMessage = (status, text, color) => {
    setMessage({
      status: status,
      text: text,
      color: color
    })
  } 
  const handleDeleteBook = (id) => {
    const localData = JSON.parse(localStorage.getItem(localName))
    const findBookByIndex = localData.find((item) => item.id === id) // object
    if(findBookByIndex) {
      const filterData = localData.filter((item) => item.id !== id) //array or array of object
      localStorage.setItem(localName, JSON.stringify(filterData))
      setBooks(filterData)
    }
  }

  const handleEditBook = (item) => {
    setForms({
      title: item.title,
      author: item.author,
      price: item.price,
      stock: item.stock,
      id: item.id
    })
    setAval(item.aval)
    setSingleBook(item)
  }
  const cancelBookUpdate = () => {
    setForms({
      title: '',
      author: '',
      price: '',
      stock: ''
    })
    setAval(false)
    setSingleBook({})
  }
  return (
    <>
      {message.status &&
        <NotifyComponent
          text={message.text}
          color={message.color}
          closeView={() => setMessage({ ...message, status: false })}
        />}
      <div className="container">
        <div className="">
          <FormComponent
            updateMessage={updateMessage}
            books={books}
            setBooks={setBooks}
            forms={forms}
            setForms={setForms}
            aval={aval}
            setAval={setAval}
            singleBook={singleBook}
            cancelBookUpdate={cancelBookUpdate}
            backToDefault={cancelBookUpdate}
          />
        </div>
        <div className="">
          <div className="title">Library</div>
          {books.map((item, index) => (
            <BooksComponents
              key={index}
              item={item}
              handleDeleteBook={handleDeleteBook}
              handleEditBook={handleEditBook}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App