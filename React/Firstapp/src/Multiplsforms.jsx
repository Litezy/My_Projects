import { useState } from 'react'

const Multiplsforms = () => {
    const [users, setUsers] = useState({
        username: '',
        email: '',
        message: '',
        gender: '',
        alive: '',
    })

    const [alive, setAlive] = useState(false)

    const [data, setData] = useState({
        username: '',
        email: '',
        message: '',
        gender: '',
        show: 'false'
    })

    const handleForm = (event) => {

        const {name, value} = event.target
        setUsers({
            ...users,
            [name]: value
            // ...users,
            // [event.target.name]: event.target.value
        })
    }
    const isValidEmail = users.email.includes('@') && users.email.endsWith('.com');
    const Submitform = () => {
        if (!users.username) return (
            alert('pls enter a valid name')
        )
        
        const isValidGender = users.gender.includes('Male') || users.gender.includes('Female')
        if(!isValidGender) return (
            alert('pls select gender')
        )
        setData({
            username: users.username,
            email: users.email,
            message: users.message,
            gender: users.gender,
            show: 'true'
        })
    }
    return (
        <div>
            <h1 className='h1'>Form Validation</h1>
            <form>
                <label>Username</label><br /><br />
                <input value={users.username} name='username' onChange={handleForm} type="text" /><br /><br />
                <input value={users.email} name='email' onChange={handleForm} type="text" /><br /><br />
                <textarea placeholder='optional' name="message" value={users.message} onChange={handleForm}></textarea><br /><br />

                <select value={users.gender} name='gender' onChange={handleForm}>
                    <option value="">--select--</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select><br /><br />
                <label>Dead / Alive</label>
                <input type="checkbox" checked={alive} onChange={event => setAlive(event.target.checked)} /> <br /><br />
                <button disabled={!isValidEmail} onClick={Submitform} type='button'>Submit</button>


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

export default Multiplsforms