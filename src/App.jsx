
import { Suspense, use, useState } from 'react'
import './App.css'
import Bikes from './Components/Bikes'
import Navbar from './Components/Navbar'
import Cart from './Components/Cart'


const getBikes = async () => {
  const res = await fetch("/bikes.json")
  return res.json();
}



function App() {
  const bikesPromise = getBikes();
  const [activeTab, setActivetab] = useState("bikes");
  const [carts, setCarts] = useState([]);
  console.log(carts);

  return (
    <>
      <Navbar />




      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center rounded-3xl bg-transparent">
        <input onClick={() => setActivetab("bikes")} type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label="Tab 1" defaultChecked />

        <input onClick={() => setActivetab("cart")} type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label="Tab 2" />

      </div>



      {

        activeTab === "bikes" && <Suspense fallback={
          <div className="flex justify-center items-center h-screen">
            <span className="loading loading-spinner text-success w-16 h-16"></span>
          </div>
        }>
          <Bikes bikesPromise={bikesPromise} carts={carts} setCarts={setCarts}></Bikes>
        </Suspense>

      }


      {
        activeTab === "cart" && <Cart carts={carts} setCarts={setCarts}></Cart>
      }
    </>
  )
}

export default App
