export default function User({user}) {
    return (
        <div>
            <h2>{user.name}</h2>
            <p>{user.age}</p>
            <p>{user.address.city}</p>
        </div>
    )
}