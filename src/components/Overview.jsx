import { useRef } from "react"
import React, { useState } from 'react'
import AddTransaction from "./AddTransaction"
import TransactionComponent from "./TransactionComponent"

const Overview = (props) => {
    const [count, setCount] = useState(0)
    const [visible, setVisible] = useState(false)
    const btnRef = useRef()

    const balance = props.income - props.expense ;

    function handleVisible() {
        setVisible(!visible)
    }

    const ExpenseContainer = ({expense, income}) => {
        return (
            <div className="flex mt-4 mb-2 justify-around items-center ">
                <div className="expense w-30 border-1 px-8 py-2 rounded-xl flex flex-col items-center">
                    <p>Expense</p>
                    <div className="expAmt text-red-900 font-bold text-2xl">₹{expense}</div>
                </div>
                <div className="income w-30 border-1 px-8 py-2 rounded-xl flex flex-col items-center">
                    <p>Income</p>
                    <div className="incAmt text-green-900 font-bold text-2xl">₹{income}</div>
                </div>
            </div>
        )
    }


    return (
        <div className="overview w-[90%] mt-2 mb-2 transition-all">
            <div className="balanceBox flex justify-between items-center">
                <div className="balance text-lg font-semibold">
                    Balance: ₹{balance }
                </div>
                <button ref={btnRef} onClick={handleVisible} className='bg-[#ECDFCC] text-[#3C3D37] font-semibold px-4 py-[5px] rounded-xl cursor-pointer'>{visible ? "Cancel" : "Add"}</button>
            </div>
            <div className={`
                    overflow-hidden 
                    transition-all duration-1000 ease-in-out 
                    ${visible
                    ? 'max-h-96 opacity-100 mt-5' // Visible state (large max-height, full opacity)
                    : 'max-h-0 opacity-0 mt-0'    // Hidden state (max-height 0, zero opacity)
                }
                `}>
                {visible && <AddTransaction handleVisible={handleVisible} transactions={props.transactions} addTransaction={props.addTransaction} />}
            </div>
            <ExpenseContainer expense={props.expense} income={props.income}/>
            <TransactionComponent transactions={props.transactions} />
        </div>
    )
}

export default Overview
