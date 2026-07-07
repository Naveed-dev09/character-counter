import { useState } from "react"







function App() {
const   [text, setText] = useState("")
console.log(text)
const handleClear = ()=>{
    setText("")
}

  return (
    <div className=" p-0 m-0 w-screen h-screen flex justify-center items-center bg-black">
      <div className="h-100 w-auto bg-transparent  border-2 border-white p-4 gap-2 rounded-xl  ">
        <h1 className="text-white text-3xl font-bold mb-4 ">Character Counter</h1>
        <textarea id="feild" placeholder="Enter text here..." value={text}
         onChange={(e)=> setText(e.target.value)}
        className="bg-white text-black placeholder:text-gray-500 border p-1.5
         border-gray-600 focus:outline-none focus:ring-1 focus:ring-white rounded-sm w-full h-60" 
         />
         <button onClick={handleClear} className="bg-white py-1.5 px-3 rounded-sm hover:bg-transparent
          hover:text-white hover:border hover:border-white transition duration-200 cursor-pointer  "
        >Clear feild</button>
        <p
         className=" text-sm text-white font-sans mt-3">
          Total Characters = {text.length}
        </p>

      </div>
    </div>
  )
}

export default App
