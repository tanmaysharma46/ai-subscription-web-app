import { Suspense, useState } from 'react'
import './App.css'
import Footer from './components/footer/Footer'
import Banner from './components/navbar/Hero/Banner'
import Navbar from './components/navbar/Navbar'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'; // Toast style must be imported
import Tabs from './components/tabs/Tabs'

// Data fetching function
const getModels = async () => {
  // Pro Tip: Vite projects-e /public likhte hoy na, / path-e file thake
  const res = await fetch("/AiData.json"); 
  if (!res.ok) throw new Error("Failed to fetch data");
  return res.json();
}

const modelPromise = getModels();

function App() {
  const [carts, setCarts] = useState([]);

  return (
    <div className="min-h-screen bg-white font-sans antialiased selection:bg-red-100 selection:text-red-600">
      {/* Toast Notification Config */}

<div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
    {/* Dynamic Nebula Blobs */}
    <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-red-900/10 blur-[130px] rounded-full animate-pulse"></div>
    <div className="absolute bottom-[0%] right-[-5%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full opacity-50"></div>
    
    {/* Subtle Star Particles (CSS Overlay) */}
    <div className="absolute inset-0 opacity-30" 
         style={{ backgroundImage: `radial-gradient(white 1px, transparent 0)`, backgroundSize: '40px 40px' }}>
    </div>
</div>

      <ToastContainer 
        position="bottom-right"
        autoClose={3000}
        theme="colored"
      />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50">
        <Navbar carts={carts} />
      </header>

      <main className="relative">
        {/* Banner Section */}
        <Banner />

        {/* Content Section with Suspense for 'use' hook */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <Suspense fallback={
            <div className="flex flex-col items-center justify-center py-32 space-y-4">
              <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-zinc-500 font-medium animate-pulse">Initializing Intelligence...</p>
            </div>
          }>
            <Tabs 
              carts={carts} 
              setCarts={setCarts} 
              modelPromise={modelPromise} 
            />
          </Suspense>
        </section>
      </main>

      {/* Footer Section */}
      <footer>
        <Footer />
      </footer>
    </div>
  )
}

export default App