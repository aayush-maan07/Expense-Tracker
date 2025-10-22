import { useState, useEffect } from 'react'
import './App.css'
import Home from './components/home'
import Overview from './components/Overview'

function App() {
  const [transactions, setTransactions] = useState([])
  const [expense, setExpense] = useState(0)
  const [income, setIncome] = useState(0)

  const addTransaction = (payload) => {
    const transactionArray = [...transactions]
    transactionArray.push(payload)
    setTransactions(transactionArray)
  }

  const calculateBalance = () => {
    let exp = 0
    let inc = 0
    transactions.forEach((payload) => {
      // ✅ fixed: use txnType instead of type
      if (payload.txnType === "Expense") {
        exp += payload.amount
      } else {
        inc += payload.amount
      }
    })
    setExpense(exp)
    setIncome(inc)
  }

  useEffect(() => {
    calculateBalance()
  }, [transactions])

  return (
    <>
      <div className="container w-lg max-w-[80vw] bg-[#697565] rounded-xl flex flex-col items-center mt-8 mb-4 transition-all ">
        {/* Optional header */}
        {/* <header className='font-bold text-2xl'>Expense Tracker</header> */}
        <Home />
        <Overview
          addTransaction={addTransaction}
          transactions={transactions}
          expense={expense}
          income={income}
        />
      </div>
    </>
  )
}

export default App
