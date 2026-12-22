import { useState,useCallback, useEffect,useRef } from "react"



function App() {
  const[length, setLength]=useState(10)
  const[isNumberAllowed, setIsNumberAllowed]=useState(false);
  const[isCharAllowed,setIsCharAllowed]=useState(false);
  const[Password,setPassword]=useState("")
  //useRef
  const passwordRef=useRef(null)
  

  const passwordgenerator=useCallback(() => {
    let pass=""
    let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(isNumberAllowed) str+="0123456789"
    if(isCharAllowed)str+="~!@#$%^&*()_+[]{}''"
    for(let i=0;i<length;i++){
      let charIndex=Math.floor(Math.random() * str.length)
      pass+=str.charAt(charIndex)

    }
    setPassword(pass)

  },[length, isNumberAllowed,isCharAllowed])
  const copyPasswordtoOurClipboard=useCallback(()=>{
    passwordRef.current?.select()
   // password.current?.setSelectionRange(0,25)
    window.navigator.clipboard.writeText(Password)


  },[Password])
useEffect(()=>{
  passwordgenerator()
},[passwordgenerator])

  return (
    <>
<div className="w-full max-w mx-auto shadow-md rounded-xl my-8 text-orange-700 bg-gray-600 px-4 py-3">
  <h1 className="text-xl text-center text-white my-3">Password Generator</h1>
<div className="flex rounded-xl shadow-md overflow-hidden mb-4">
  <input
   type="text"
    value={Password} 
    className="outline-none w-full py-1 px-3"
    placeholder="Password"
    readOnly
    style={{backgroundColor: "white"}}
    ref={passwordRef}

    />
    <button
    onClick={copyPasswordtoOurClipboard}
   className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">Copy</button>
</div>
<div className="flex text-sm gap-x-2">
<div className="flex items-center gap-x-1">
<input
type="range"
min={10}
max={80}
value={length}
className="cursor-pointer"
onChange={(e)=>{setLength(Number(e.target.value))}}
/>
<label htmlFor="">Length: {length}</label>
</div>
<div className="flex items-center gap-x-1">
  <input
  type="checkbox"
  name=""
  id="numInput"
  defaultChecked={isNumberAllowed}
 // onChange={()=>{setIsNumberAllowed(true)}}
 onChange={()=>{setIsNumberAllowed((prev)=>!prev)}}

  ></input>
   <label htmlFor="numInput">Numbers</label>

</div>
<div className="flex items-center gap-x-1">
  <input
  type="checkbox"
  name=""
  id="charInput"
  defaultChecked={isCharAllowed}
 // onChange={()=>{setIsNumberAllowed(true)}}
 onChange={()=>{setIsCharAllowed((prev)=>!prev)}}

  ></input>
   <label htmlFor="charInput">Characters </label>

</div>
</div>
</div>

</>
  )
}


export default App
