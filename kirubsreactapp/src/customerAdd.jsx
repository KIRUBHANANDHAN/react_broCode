import React, { useState,useEffect } from "react";
import CustomerView from "./customerView";

export default function CustomerAdd() {

    const [inputValue, setInput] = useState("");
    const [customers, setCustomers] = useState([]);
    function addCustomer() {
        if (inputValue) {

            setCustomers((previouState) => [...previouState, inputValue]);
            // console.log('customers value', customers)
            setInput("")
        }

        
    }

    useEffect(() => {
            console.log("customers value", customers);
        }, [customers]);
    return  <>
    <div>
        <h1>React redux Example</h1>
        <h2>Add Customer</h2>
        <input type="text" value={inputValue} onChange={(e) => setInput(e.target.value)} />
        <button onClick={addCustomer}>
            Add
        </button>

    </div>
    <CustomerView customers={customers}/>
    </>
}