function DesUser({people, section, passData}) {
    const {username, age} = section
    // event listener
    const dataValue = Math.floor(Math.random() * 1000)
    return (
        <div>
            <h1>{people}</h1>
            <h1>{age}</h1>
            <h1>{username}</h1>
            <h1>{section.username}</h1>
            <button onClick={() => passData(dataValue)}>click me</button>
        </div>
    )
}
export default DesUser

// function sumNumber(a, b) {
//     console.log(a + b)
// } 

// sumNumber(3, 5)