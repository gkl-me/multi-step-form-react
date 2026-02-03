import {  createContext, useState } from "react";


export const formContext = createContext()


export default function FormContext({children}){

    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [phone,setPhone] = useState("")

    return (
        <formContext.Provider value={{name,setName,email,setEmail,phone,setPhone}}>
            {children}
        </formContext.Provider>
    )
}