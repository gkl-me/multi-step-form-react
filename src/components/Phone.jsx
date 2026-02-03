

import React, { useContext } from 'react'
import { formContext } from '../context/FormContext'

export default function Phone() {
    
    const {phone,setPhone} = useContext(formContext)

  return (
    <div>
        <h1>Phone</h1>
        <input type="text" name="phone" value={phone} 
            onChange={(e) => {
                setPhone(e.target.value)
            }}
        placeholder='Enter your number' />
    </div>
  )
}
