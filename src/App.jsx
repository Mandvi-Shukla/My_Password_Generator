import { useState , useCallback  , useEffect , useRef} from 'react'


function App() {
  const [length, setlength] = useState(8)
  const [numAllowed , setnumAllowed] = useState(false)
  const [charAllowed , setCharAllowed] = useState(false)

  const [password , setPassword]= useState("");

  const passwordRef = useRef(null)

  const passwrdGen = useCallback(( )=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numAllowed) str += "0123456789"
    if( charAllowed) str += "`~!#$%^&*()_-+={}[]|\/.,;:?<>"

    for( let i = 1; i<=length ; i++){

      let idx =Math.floor( Math.random() * str.length  + 1 ) 
      pass += str.charAt(idx)  
    }

    setPassword(pass)
  }, [length , numAllowed , charAllowed , setPassword])

  //if we would hv made in next js then we will not have access the window element . here since its react so running on any broweser will have access to window element
  // here you can see we have copied the text into clipboard without using useRef hook
  const copyPasswordToClipboard = useCallback(( )=>{

    //passwordRef.current?.select(); 

    //or             
    passwordRef.current?.focus(); // selectionrange is alone not able to focus
    passwordRef.current?.setSelectionRange(0,password.length) ; 
    //or
    //passwordRef.current?.select(); 
    //passwordRef.current?.setSelectionRange(0,password.length) ; 

    window.navigator.clipboard.writeText(password) // actual selction ye kr raha hai .. upar wale sirf highlighted effect de rhe h

  }, [password])

  //the what is the need of useref :
//   useRef is used to interact with the actual input element to:
// 1️⃣ Select (highlight) the text
// 2️⃣ Give a click / feedback effect when Copy is pressed
//useRef is required to directly access the input element to create selection and interaction effects without re-rendering.

  

  
  
  useEffect( ()=>{
    passwrdGen()
  },[length , numAllowed , charAllowed , passwrdGen] )

  // useCallback is responsible for optiizing and caching && it takes fn definition as inpution  
  // use effect is responsible for running && it takes fn call 

  

  return (
    <>
    <div>Password Generator</div>
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700 p-4">
      <div className='text-white text-2xl text-center mb-1'>Password Generator  </div>
      <div className = "flex shadow rounded-lg overflow-hidden mb-4">
        <input
         type="text"
         value={password}
         className='outline-none w-full py-1 px-3 bg-gray-100'
         placeholder='password : '
         readOnly 
         ref={passwordRef}
         />

         <button 
         className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 '
         onClick={copyPasswordToClipboard}
         >copy</button>

      </div>
      <div className='flex text-sm gap-x-2'>

        <div className ='flex items-center gap-x-1'>
          <input 
          type="range"
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e) => {setlength(e.target.value)}}
          
          
           />
           <label htmlFor="">length : {length}</label>
        </div>

        <div className ='flex items-center gap-x-1'>
          <input 
          type="checkbox"
          defaultChecked = {numAllowed}
          id='numberInput'
          onChange={()=>{
            setnumAllowed( (prev) => !prev ); 
          }}
           />
           <label htmlFor="numberInput">Numbers</label>
        </div>

        <div className ='flex items-center gap-x-1'>
          <input 
          type="checkbox"
          defaultChecked = {charAllowed}
          id='charInput'
          onChange={()=>{
            setCharAllowed( (prev) => !prev ) ;
          }}
           />
           <label htmlFor="charInput">Charachters</label>
        </div>



      </div>
    </div>
    </>
  )
}

export default App ;
