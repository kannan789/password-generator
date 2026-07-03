import {useState, useEffect, useCallback, useRef} from "react"



function PasswordGenerator(){

   const [password, setPassword]=useState('');
   const [length, setLength]=useState(8);
   const [charAllow,setCharAllow]=useState(false);
   const [numAllow, setNumAllow]=useState(false);
   const [isClicked,setIsClicked]=useState(false);
   const [bgclr,setBgclr]=useState("black");

   const passwordRef=useRef(null);


   useEffect(()=>
   {
      generatePassword()
      if(isClicked)
      {
      setIsClicked(false)
      setBgclr("black")
      }
   },[length,charAllow, numAllow]);


const generatePassword= useCallback(()=>
      {
      
      console.log(password);

      let pass="";
      let s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      let num="0123456789";
      let chr="!@#$%^&*()_+";
      if(numAllow)
      {
         s+=num;
      }
      if(charAllow)
      {
         s+=chr;
      }

      for(let i=0;i<length;i++)
      {
         let index=Math.floor(Math.random()*s.length+1);
         pass+=s.charAt(index);
      }

      setPassword(pass);
   },[length,charAllow, numAllow])

   const copyPassword = () => {
      window.navigator.clipboard.writeText(password);
      passwordRef.current?.select();
      setIsClicked(true);
      setBgclr("white");

   }   


    return(
        <>
        <div style={{display:"flex",flexDirection:"column", marginTop:"100px"}}>
         <h2>Password Generator</h2>

         <div style={{display:"flex",justifyContent:"center", alignItems:"center",gap:"0px" ,margin:"10px auto"}}>
            <input type="text"style={{backgroundColor:bgclr, color:"white",padding:"5px 10px", width:"400px", borderRadius:"8px 0 0 8px"}} value={password} ref={passwordRef} />
            <button style={{backgroundColor:"#0055EE", color:"white",width:"100px", padding:"7px 10px", borderRadius:"0 8px 8px 0", border:"none"}} 
             onClick={copyPassword}
             
            >
              { isClicked ? "copied" : "copy"} 
               
               </button>
         </div>
         <div style={{display:"flex", margin: "10px auto", gap:"5px", color:"a"}}>
            <input type="range" min={8} max={16} onChange={(e)=> setLength(e.target.value)}/>
            <label>Password Length: {length}</label>
            <input type="checkbox" checked={numAllow}  onChange={() => setNumAllow((prev) => !prev)} />
            <label>Numbers</label>
            <input type="checkbox" checked={charAllow}  onChange={() => setCharAllow((prev)=> !prev)} />
            <label>Characters</label>
         </div>
        
         </div>
        </>
    )
}

export default PasswordGenerator;