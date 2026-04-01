
import { Suspense } from 'react'
import './App.css'
import Bikes from './Components/Bikes'
import Navbar from './Components/Navbar'


const getBikes = async () => {
  const res = await fetch("/bikes.json")
  return res.json();
}



function App() {
  const bikesPromise = getBikes();

  return (
    <>
      <Navbar />
      <Suspense fallback={
        <div className="flex justify-center items-center h-screen">
          <span className="loading loading-spinner text-success w-16 h-16"></span>
        </div>
      }>
        <Bikes bikesPromise={bikesPromise}></Bikes>
      </Suspense>
    </>
  )
}

export default App
