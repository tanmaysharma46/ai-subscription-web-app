
import { Suspense, useState } from 'react'
import './App.css'
import Card from './components/card/Card'
import Footer from './components/footer/Footer'
import Models from './components/models/Models'
import Banner from './components/navbar/Hero/Banner'
import Navbar from './components/navbar/Navbar'
import { ToastContainer } from 'react-toastify'
import Carts from './components/Carts'
import Tabs from './components/tabs/Tabs'

const getModels = async () => {
  const res = await fetch("/public/AiData.json");

  return res.json();


}
const modelPromise = getModels();

function App() {

  //lifting data from model to cart 

  const [carts,setCarts]=useState([])
  // console.log(carts);



  return (

    <>
      <ToastContainer />
      <nav>
        <Navbar />

      </nav>
      <main>
        <Banner />
        <Tabs carts={carts} setCarts={setCarts} modelPromise={modelPromise} />






      </main>


      <footer>
        <Footer />
      </footer>

    </>
  )
}

export default App
