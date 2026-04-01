import React, { useState } from 'react';

import {useNavigate} from "react-router-dom";


function Login() {
   const [inputEmail, setEmailValue] = useState('');
   const [inputPassword, setPasswordValue] = useState('');
   const navigate = useNavigate();
  
   const handleLogin= async()=>{
        if (!inputEmail.trim() || !inputPassword.trim()) {
            return alert("Invalid credentials");
}
        const postData = {
                    "email": inputEmail,
                    "password" : inputPassword

                  };
            const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
              method:'POST',
              headers:{
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(postData), 

            });
            if ( !response.ok)
            {
                return alert("invalid credentials");

            }
            const result = await response.json();
            localStorage.setItem('token',(result.accessToken));
             console.log(localStorage.getItem('token'));
            
         
        
              navigate("/task");
            

        };
          
    
  return (
   
    <>
      <div>
        <h1>Login</h1>
        <input  className="email" type="email" placeholder='Enter email' value={inputEmail} 
                  onChange={(event) => setEmailValue(event.target.value)}/>
         <input className="password"  type="password" placeholder='Enter password' value={inputPassword} 
                  onChange={(event) => setPasswordValue(event.target.value)} />

         
        
         <button onClick={
        
                handleLogin

         }>

            Login
         </button>



      </div>
     
    </>
  )
}



export default Login
