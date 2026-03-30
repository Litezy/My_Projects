import { useState } from 'react'

const Forms = () => {
    const [error, setErrors] = useState('')
    const [form, setForm] = useState('')
    const [nums, setNums] = useState([1, 2, 3])
    const [users, setUsers] = useState({
        username: 'John',
        Age: 20,
        Country: 'Portugal'
    })

    const AddNums = () => {
        const newData = nums.length + 1
        setNums([
            ...nums, newData
        ])
    }
    const Changeusername = () => {
        setTimeout(setErrors, 2000)
        if (!form || form.length < 1){
            return setErrors('input a valid username')
        }
        setUsers({
            ...users,
            username: form

        })
    }

    const Changeuserage = () =>{
        setUsers({
            ...users,
            Age: Math.floor(Math.random()* 100)
        })
    }

    const Changeusercountry = ()=>{
        setUsers({
            ...users,
            Country: 'Argentina'
        })
    }

    return (
        <div>
            <form action="">
                <label htmlFor="name">Username</label><br />
                <h1>{form}</h1>
                <input onChange={(event) => {
                    setForm(event.target.value)
                }} className='input' type='text/plain' />

                <h1>{nums.map((item, index) => (
                    <span key={index}>{item}, </span>
                ))}</h1>
                <button type='button' onClick={AddNums}>Click to Add Number</button><br />

                <h1>{users.username}</h1>
                <button type='button' onClick={Changeusername}>Change Username</button><br />

                <h1>{users.Age}</h1>
                <button type='button' onClick={Changeuserage}>Change User Age</button><br />


                <h1>{users.Country}</h1>
                <button type='button' onClick={Changeusercountry}>Change User Country</button><br />

                <div style={{color: 'red'}}>{error}</div>
            </form>
        </div>
    )
}

export default Forms