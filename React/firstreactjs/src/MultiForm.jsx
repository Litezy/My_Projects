import React, { useState } from 'react'

const MultiForm = () => {
    const [forms, setForms] = useState({
        username: '',
        email: '',
        message: '',
        gender: ''
    })
    const [data, setData] = useState({
        username: '',
        email: '',
        message: '',
        gender: '',
        show: false
    })
    const [alive, setAlive] = useState(false)

    const handleForm = (event) => {
        setForms({
            ...forms,
            [event.target.name]: event.target.value
        })
    }

    const SubmitForm = () => {
        if (!forms.username) return alert('enter username')
        setData({
            username: forms.username,
            email: forms.email,
            message: forms.message,
            gender: forms.gender,
            alive: alive,
            show: true
        })
    }
    return (
        <div>
            <form>
                <label>Username</label>
                <input value={forms.username} name="username" onChange={handleForm} type="text" />
                <br /> <br />
                <label>Email</label>
                <input value={forms.email} name="email" onChange={handleForm} type="email" />
                <br /> <br />
                <label>Your Message</label>
                <textarea value={forms.message} name="message" onChange={handleForm}></textarea>
                <br /> <br />
                {/* <label>Your Message</label>
                <textarea value={forms.message} onChange={event => setForms({ ...forms, message: event.target.value })}></textarea>
                <br /> <br /> */}
                <label>Gender</label>
                <select value={forms.gender} name="gender" onChange={handleForm}>
                    <option value="">--Select--</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>
                <br /> <br />
                <label>Dead / Alive</label>
                <input type="checkbox" checked={alive} onChange={event => setAlive(event.target.checked)} />
                <br /> <br />
                <button onClick={SubmitForm} type="button">submit</button>
            </form>
           {data.show ? <h1>
                <div>username: {data.username}</div>
                <div>Email: {data.email}</div>
                <div>Message: {data.message}</div>
                <div>gender: {data.gender}</div>
                <div>Alive: {alive ? 'Alive' : 'Dead'}</div>
            </h1> : ''}
        </div>
    )
}

export default MultiForm