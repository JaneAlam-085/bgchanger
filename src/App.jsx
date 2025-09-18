import { useState } from 'react'
import './App.css'

function App() {
  const [color, setcolor] = useState("Olive")

  return (
    <>
     <div className="w-full h-screen duration-300" style={{backgroundColor: color}}>
      <h1 className="flex justify-center text-black items-center font-bold">This color is  {color}</h1>
        <div className="fixed flex flex-wrap justify-center inset-x-0 px-2 bottom-12">
          <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-6 py-2 rounded-3xl">
            <button className='px-4 py-1 rounded-3xl text-white' style={{backgroundColor: "red"}} onClick={() => setcolor("red")}>Red</button>
            <button className='px-4 py-1 rounded-3xl text-white' style={{backgroundColor: "blue"}} onClick={() => setcolor("blue")}>Blue</button>
            <button className='px-4 py-1 rounded-3xl text-black' style={{backgroundColor: "yellow"}} onClick={() => setcolor("yellow")}>Yellow</button>
            <button className='px-4 py-1 rounded-3xl text-blue-950' style={{backgroundColor: "green"}} onClick={() => setcolor("green")}>Green</button>
            <button className='px-4 py-1 rounded-3xl text-orange-600' style={{backgroundColor: "pink"}} onClick={() => setcolor("pink")}>Pink</button>
            <button className='px-4 py-2 rounded-3xl text-white' style={{backgroundColor: "maroon"}} onClick={() => setcolor("maroon")}>Maroon</button>
            <button className='px-4 py-2 rounded-3xl text-white' style={{backgroundColor: "purple"}} onClick={() => setcolor("purple")}>Purple</button>

          </div>
        </div>
     </div>
    </>
  )
}

export default App
