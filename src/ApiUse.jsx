import { use } from "react"

export default function Api({fetchUser}){
    const users=use(fetchUser)
    return(
        <div>
            {
                users.map((user)=>(
                    <div key={user.id}>
                        <h2>Name: {user.name}</h2>
                        <h3>Company: {user.company.name}</h3>
                        <h4>City: {user.address.city}</h4>
                        <hr />
                    </div>
                ))
            }
        </div>
    )
}