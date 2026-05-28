import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CreateAccount =()=>{
    let navigate=useNavigate()
    let [formData,setformData]=useState({
        AccName:" ",
        AccType:" ",
        InitialBalance:" "
    })

    let handleChange=(e)=>{
        setformData({...formData,[e.target.name]:e.target.value})

    }

    let handleSubmit=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:3000/accounts',{...formData,InitialBalance:parseFloat(formData.InitialBalance)})
        .then((res)=>{
            console.log(res)
            toast.success("Account Created")
            setformData({
                AccName:" ",
                AccType:"Savings",
                InitialBalance:" "

            })

        })
        setTimeout(() => {
            navigate('/accounts')
            
        }, 5000)
        
        .catch((err)=>{
            console.log(err)
            toast.error("Something is wrong")       
         })

    }
    return(
        <section className="create-account">
            <aside className="create-account-header">
                <h2>Create Account</h2>
          
            <form  onSubmit={handleSubmit}>
                <label htmlFor="AccName">Account Name:</label>
                <input type="text" id='AccName' onChange={handleChange} name="AccName" placeholder="Enter the account name"/>
                <br />
                <br />
                <label htmlFor="AccType">Account Type:</label>
                <select name="AccType" id="AccType" onChange={handleChange}>
                    <option value="Savings">Savings</option>
                    <option value="Current">Current</option>
                    <option value="Credit">Credit</option>
                </select>
                <br /><br />
                <label htmlFor="InitialBalance">Initial Balance:</label>
                <input type="number" name="InitialBalance" id="InitialBalance" onChange={handleChange} placeholder="Enter Initial Balance:"/>
                <br /><br />
                <button>Create Account</button>
                <button>Reset</button>
            </form>
         </aside>
        </section>
    )
}
export default CreateAccount