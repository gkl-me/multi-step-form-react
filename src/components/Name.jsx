import { useContext } from "react"
import { formContext } from "../context/FormContext"


function Name() {

    const {name,setName} = useContext(formContext)

  return (
    <div>
        <h1>Name</h1>
        <input type="text" name="name" value={name}
            onChange={(e) => {
                setName(e.target.value)
            }}
        placeholder="Enter your name" />
    </div>
  )
}

export default Name