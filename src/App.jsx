import { useContext, useState } from 'react'
import './App.css'
import Email from './components/Email'
import Name from './components/Name'
import Phone from './components/Phone'
import { formContext } from './context/FormContext'

function App() {

  const data = [
    {step:<Name/>},
    {step:<Email/>},
    {step:<Phone/>}
  ]

  const [currentIndex,setCurrentIndex] = useState(0)
  const {name,email,phone} = useContext(formContext)


  const onNext = () => {
  if (currentIndex === data.length - 1) {
    onSubmit()
  } else {
    setCurrentIndex(prev => prev + 1)
  }
}

  const onPrev = () => {
    setCurrentIndex(prev => prev-1)
  }

  const onSubmit = () => {
    console.log("data",{
      name,
      email,
      phone
    })
  }

  return (
    <div>

      {data[currentIndex].step}

      <button
        disabled={currentIndex == 0}
        onClick={() => onPrev()}
      >Prev</button>
      <br />
      <button

        onClick={() => onNext()}
      >{currentIndex == data.length-1 ? "Submit":"Next" }</button>
    </div>
  )
}

export default App
