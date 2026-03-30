import { useState } from 'react'

const Forms = () => {
    const [form, setForm] = useState('')

    const [nums, setNums] = useState([1, 2, 3])

    const [error, setError] = useState('')

    const [users, setUsers] = useState({
        username: 'john',
        age: 23,
        gender: 'male'
    })

    const AddNums = () => {
        // setNums()
        const newData = nums.length + 1
        setNums([...nums, newData])
    }

    const ChangeUsername = () => {
        setTimeout(() => {setError('')}, 2000)
        if(!form || form.length < 1) return setError('enter a valid username')
        setUsers({
            ...users,
            username: form
        })
    }

    const ChangeuserAge = () => {
        setUsers({
            ...users,
            age: Math.floor(Math.random() * 100)
        })
    }

    const Changeusergender = () =>{
        setUsers({
            ...users,
            gender: 'female'
        })
    }
  return (
    <div>
        <form>
            <h1>{form}</h1>
            <input value={form} onChange={(event) => {
                setForm(event.target.value)}} type="text" />
            <br />
            <h1>
                {nums.map((item, index) => (
                    <span key={index}>{item}, </span>
                ))}
            </h1>
            <button type="button" onClick={AddNums}>click to add number</button>
            <h1>
                <div>{users.username}</div>
            <button type="button" onClick={ChangeUsername}>change username</button><br />

                <div>{users.age}</div>
                <button type="button" onClick={ChangeuserAge}>change Age</button><br />

                <div>{users.gender}</div>
            <button type="button" onClick={Changeusergender}>change gender</button>

            </h1>
            <div style={{color: 'red'}}>{error}</div>
        </form>
    </div>
  )
}

export default Forms 