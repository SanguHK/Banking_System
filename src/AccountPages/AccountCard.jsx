import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

const AccountCard = (props) => {
    let { acc } = props

    let [type, setType] = useState('')
    let [form, setFrom] = useState({
        amount: " ",
        description: " ",
        accountNo: " ",
        reciverName: " "
    })
    let handleChage = (e) => {
        setFrom({ ...form, [e.target.name]: e.target.value })
    }
    let handleDeposit = () => {
        let updateBalance=Number(acc.InitialBalance)+Number(form.amount);

        axios.patch(`http://localhost:3000/accounts/${acc.id}`,{
            InitialBalance:updateBalance
        })

        axios.post(`http://localhost:3000/transactions`,{
            accountId:acc.id,
            accountName:acc.AccName,
            amount:form.updateBalance,
            type:"Deposit",
            date:new Date().toLocaleString()
        })
        toast.success("Deposited Successufully");

        setTimeout(() => {
            window.location.reload()
            
        }, 3000);
    }
     let handleWithdraw = () => {
        let updateBalance=Number(acc.InitialBalance)-Number(form.amount);

        axios.patch(`http://localhost:3000/accounts/${acc.id}`,{
            InitialBalance:updateBalance
        })

        axios.post(`http://localhost:3000/transactions`,{
            accountId:acc.id,
            accountName:acc.AccName,
            amount:form.updateBalance,
            type:"Deposit",
            date:new Date().toLocaleString()
        })
        toast.success("Withdraw Successufully");

        setTimeout(() => {
            window.location.reload()
            
        }, 3000);
    }

    



    return (
        
            <div className="account-card">

                <h2>Account Name: {acc.AccName}</h2>

                <p>Account Type: {acc.AccType}</p>

                <h3>Balance :₹ {acc.InitialBalance}</h3>

                <div className="card-buttons">
                    <button onClick={() => { setType('deposit') }}>Deposit</button>
                    <button onClick={() => { setType('withdraw') }}>Withdraw </button>
                    <button onClick={() => { setType('transfer') }}>Transfer</button>
                    <button onClick={() => { setType('delete') }}>Delete</button>
                </div>
             <section className="transactions">
                {
                type === 'deposit' && (

                    <>
                        <input type="number" placeholder="Enter the amount" name='amount' onChange={handleChage} />
                        <input type="text" placeholder="Enter Description" name='description' onChange={handleChage} />
                        <button onClick={handleDeposit}>Confirm Deposit</button>
                    </>
                )
            }
            {
                type === 'withdraw' && (

                    <>
                        <input type="number" placeholder="Enter the amount" name='amount' onChange={handleChage} />
                        <input type="text" placeholder="Enter the Description" name='description' onChange={handleChage} />
                        <button onClick={handleWithdraw}>Confirm Withdraw</button>
                    </>
                )
            }
            {
               type === 'transfer' && (

                    <>
                        <input type="number" placeholder="Enter the Amount" name='amount' onChange={handleChage} />
                        <input type="text" placeholder="Enter the Description" name='description' onChange={handleChage} />
                        <input type="number" placeholder="Enter the Account No" name="accountNo" />
                        <input type="text " placeholder="Enter the Reciever name" name="recieverNamebr" />
                        <button >Confirm Transfer</button>
                    </>
                ) 
            }
            {
                type === 'delete' && (

                    <>
                         <button >Confirm Delete</button>
                    </>
                ) 
                
            }
             </section>
            </div>

           
        
    )
}
export default AccountCard