import React, { useState } from "react";
import axios from "axios";
import {toast} from 'react-toastify'
import { useNavigate } from "react-router-dom";

const Register =()=>{
let navigate = useNavigate()
    let [userData,setData]=useState({
        name:"",
        email:"",
        password:""
    })

    let handleData=(e)=>{
        setData({...userData,[e.target.name]:e.target.value})
    }

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(userData)
        axios.post(`http://localhost:3000/register`, userData)
            .then((res) => {
                toast.success("User Register Successfully")
                setData({ username: "", email: "", password: "", phNum: "" })
                setTimeout(() => {
                    navigate('/login')
                },3000)

            }).catch((err) => {
                console.log(err)
                toast.error("User not Registered")
            })
    }
    return( <form  onSubmit={handleSubmit} className='register-form'>
            <fieldset>
                <h3>Register</h3>
                <label htmlFor="name">Name:</label>
                <input type="text" id='name' name='name' onChange={handleData} placeholder="Enter the name" />
                <br /><br />
                <label htmlFor="email">Email:</label>
                <input type="email" id='email' name='email'  onChange={handleData} placeholder="Enter the email" />
                <br /><br />
                 <label htmlFor="password">Password:</label>
                <input type="password" id='password'  onChange={handleData} name='password' placeholder="Enter the password" />
                <br /><br />
                <button>Submit</button>
                <button>Reset</button>
            </fieldset>
        </form>
    )
}
export default Register