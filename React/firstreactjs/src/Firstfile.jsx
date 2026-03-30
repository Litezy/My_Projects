import { useState } from "react"
import DesUser from "./DesUser"
import SingleUser from "./SingleUser"

function FirstFile() {
    // hooks
    // useState, useEffect, useRef, useCallback, useTransition
    // useState = memory
    const [data, setData] = useState('gas')
    const user = {
        username: 'faith',
        age: 30
    }

    const PassDataFromChild = (value) => {
        setData(value)
    }
    return (
        <div>
            <h1>{data}</h1>
            <h1>{user.username}</h1>
            <div>Hello world</div>
            <DesUser people="take care of yout self" username={user.username} age={user.age} section={user} passData={PassDataFromChild} />
            {/* <SingleUser people="take care of yout self" username={user.username} age={user.age} section={user} /> */}
        </div>
    )
}
export default FirstFile