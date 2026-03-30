function SingleUser(props) {
    console.log(props, 'section')
    const myname = props.username 
    const {username} = props
    // destructuring
    /*
destructuring is the ability of turning the keys of an object into variables
{
    username: 'golf'
}
username = 'gold'
    */
    return (
        <>
        <h1>{props.people}</h1>
        <h1>{props.section.username}</h1>
        <h1>{props.age}</h1>
        </>
    )
}

export default SingleUser