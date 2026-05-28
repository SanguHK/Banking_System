import React from "react";
import Navbar from "./Pages/Navbar";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Pages/Layout";
import Homepage from "./Pages/Homepage";
import Deposits from "./Pages/Deposits";
import Loans from "./Pages/Loans";
import Accounts from "./Pages/Accounts";
import Login from "./Auth/Login";
import Register from "./Auth/Register";
import Transactions from "./Pages/Transactions";
import CreateAccount from "./AccountPages/CreateAccount";
import { ToastContainer } from "react-toastify";
// import { router } from "json-server";

const App =()=>{
    
        let routers=createBrowserRouter([
            {
                path:'/',
                element:<Layout/>,
                children:[
                    {
                        path:'/',
                        element:<Homepage/>,

                    },
                    {
                        path:'/deposits',
                        element:<Deposits/>,

                    },
                    {
                        path:'/loans',
                        element:<Loans/>,

                    },
                    {
                        path:'/accounts',
                        element:<Accounts/>,
                        children:[
                            {
                                path:'/accounts/CreateAccount',
                                element:<CreateAccount/>
                            }
                        ]

                    },
                    {
                        path:'/',
                        element:<Homepage/>,

                    },
                    {
                        path:'/deposits',
                        element:<Deposits/>,

                    },
                    {
                        path:'/',
                        element:<Homepage/>,

                    },
                    {
                        path:'/deposits',
                        element:<Deposits/>,

                    },
                    {
                        path:'/login',
                        element:<Login/>,

                    },
                    {
                        path:'/register',
                        element:<Register/>,

                    },
                    ,
                    {
                        path:'/transactions',
                        element:<Transactions/>,

                    }
                
            ]

            }
        ])
    
        return(
            <div>
                <RouterProvider router={routers}>

                </RouterProvider>
                <ToastContainer/>
            </div>
        )
    
}
export default App