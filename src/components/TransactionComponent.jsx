import React, { useState, useEffect } from 'react'

const TransactionComponent = (props) => {
    const [searchText, setSearchText] = useState("")
    const [filteredTransaction, setFilteredTransaction] = useState(props.transactions)

    const filterData = (searchText) => {
        if (!searchText || !searchText.trim().length) {
            setFilteredTransaction(props.transactions)
            return
        }
        let txn = [...props.transactions]
        txn = txn.filter((payload) =>
            payload.desc.toLowerCase().includes(searchText.toLowerCase().trim())
        )
        setFilteredTransaction(txn)
    }

    // ✅ Run filter when transactions change (e.g., new added)
    useEffect(() => {
        filterData(searchText)
    }, [props.transactions])

    const TransactionCell = (props) => {
        return (
            <div
                className={`flex bg-[#D6BD98] w-full text-zinc-800 rounded-lg mt-2 justify-between px-10 py-1 border-r-4 ${
                    props.payload?.txnType === "Expense"
                        ? "border-red-800"
                        : "border-green-800"
                }`}
            >
                <span>{props.payload.desc}</span>
                <span>₹{props.payload.amount}</span>
            </div>
        )
    }

    return (
        <div className='transactionsHistory flex flex-col items-center'>
            <span className='text-zinc-800 font-bold text-xl my-2'>Transactions</span>

            <input
                type="text"
                placeholder='Search'
                value={searchText}
                onChange={(e) => {
                    setSearchText(e.target.value)
                    filterData(e.target.value)
                }}
                className='Search w-full outline-none bg-[#e6e8e9] text-black pl-2 py-1 rounded-lg'
            />

            {filteredTransaction.length
                ? filteredTransaction.map((payload, index) => (
                      <TransactionCell key={index} payload={payload} />
                  ))
                : ""}
        </div>
    )
}

export default TransactionComponent
