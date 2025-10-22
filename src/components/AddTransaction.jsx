import React, { useState } from 'react'

const AddTransaction = (props) => {
    const [amount, setAmount] = useState("")
    const [desc, setDesc] = useState("")
    const [txnType, setTxnType] = useState("Expense")

    const AddTransactionDetail = ()=>{
        props.addTransaction({amount:Number(amount), desc, txnType, id:Date.now()})
        props.handleVisible()
    }

    const showTxn = ()=>{
        console.log(props.transactions)
    }

    return (
        <div className="TransactionDetails transition-all border-2 border-gray-400 rounded-lg p-4 flex flex-col justify-center items-center gap-2">

            <input placeholder='Amount' type='number' value={amount} onChange={(e) => { setAmount(e.target.value); }} className='border-2 text-center rounded-md border-gray-700 p-[3px] outline-0 no-spinner ' />

            <input placeholder='Description' value={desc} onChange={(e) => { setDesc(e.target.value); }} 
            className='border-2 text-center rounded-md border-gray-700 p-[3px] outline-0' />


            <div className="radioBtn flex gap-5">

                <div className='flex gap-2'>

                    <input type="radio" id='expense' name='txnType' value="Expense" checked={txnType === "Expense"} onChange={(e) => setTxnType(e.target.value)} />
                    <label htmlFor="expense">Expense</label>
                </div>

                <div className='flex gap-2'>

                    <input type="radio" id='income' name='txnType' value="Income" checked={txnType === "Income"}
                        onChange={(e) => setTxnType(e.target.value)} />
                    <label htmlFor="income">Income</label>
                </div>
            </div>

            <button onClick={()=>{AddTransactionDetail(),showTxn()}} className='AddButton bg-[#ECDFCC] text-[#3C3D37] font-semibold py-1 px-5 rounded-xl cursor-pointer'>Add </button>
        </div>
    )
}

export default AddTransaction
