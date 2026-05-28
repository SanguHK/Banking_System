import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const Login =()=>{
    let [email, setEmail] = useState('')
  let [password, setPassword] = useState('')
  let naviage=useNavigate;

  let handleEmail=(e)=>{
    setEmail(e.target.value)
  }

  let handlePassword=(e)=>{
    setPassword(e.target.value)
  }
  let handleSubmit=(e)=>{
        e.preventDefault()
        console.log(email,password)
        axios.get(`http://localhost:3000/register`)
        .then((res)=>{
            console.log(res.data)
         let user = res.data.find((val) => {
          return val.email === email && val.password === password
        })

         if (user) {
          toast.success("Login Successfull")
          setTimeout(()=>{
            naviage('/')
          },3000)
        } else {
          toast.error("Invalid Details")
        }
      })

  }
    
    return(
       
        <form onSubmit={handleSubmit} className='register-form' >
            <ToastContainer/>
            <fieldset>
                <h3>Login</h3>
                <label htmlFor="email">Email:</label>
                <input type="email" id='email' name='email' onChange={handleEmail}placeholder="Enter the email" autoComplete="current-email" />
                <br /><br />
                 <label htmlFor="password">Password:</label>
       <input type="password" id="password" name="password" onChange={handlePassword} placeholder="Enter the password" autoComplete="current-password"
/>
                <br /><br />
                <button>Submit</button>
                <button>Reset</button>
            </fieldset>
        </form>
        
    )
}
export default Login