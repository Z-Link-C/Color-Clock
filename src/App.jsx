import { useState } from 'react'
import './App.css'
import { format } from 'date-fns'


export default function App() {
  async function getCurrentTime() {
    const now = new Date()
    const formattedTime = format(now, 'hh:mm:ss bbbb')
    setCurrentTime(formattedTime)
  }

  const [currentTime, setCurrentTime] = useState(format(new Date(), 'hh:mm:ss'))

  setInterval(getCurrentTime, 1000)
  return (
    <>
      <h1>Color Clock</h1>
      <p>{currentTime}</p>
    </>
  )
}

