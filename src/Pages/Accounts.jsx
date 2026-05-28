import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import AccountCard from "../AccountPages/AccountCard";

const Accounts=()=>{
    let [accounts, setAccounts]=useState([]);

    let location=useLocation();

    useEffect(()=>{
        axios.get('http://localhost:3000/accounts')
        .then((res)=>{
            console.log(res)
            console.log(res.data)
            setAccounts(res.data)
        })
    },[location.pathname])

    return(
       <div>
        <section className="accounts-container">{
            
            Location.pathname!='/accounts/createAccount' && (
                 <aside className="accounts-header">
                <button><NavLink to='/accounts/createAccount'>Create Account</NavLink></button>
            </aside> 
            )}
            
            <aside className="accounts-container-details">
                
                {
                    accounts.map((acc)=>{
                        console.log(acc)
                        return(
                            <AccountCard acc={acc}/>
                        )
                    })
                    
                }
                
            </aside>
            
           
          <Outlet/>
        </section>
       </div>
    )
}
export default Accounts