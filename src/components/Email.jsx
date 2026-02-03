import { useContext } from "react"
import { formContext } from "../context/FormContext"



export default function Email() {

    const {email,setEmail} = useContext(formContext)

  return (
    <div>
        <h1>Email</h1>
        <input type="text" name="email" id="" value={email} 
            onChange={(e) => {
                setEmail(e.target.value)
            }}
        placeholder="Enter your  name" />
    </div>
  )
}
