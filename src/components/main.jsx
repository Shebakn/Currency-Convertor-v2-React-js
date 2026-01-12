import DrowpDown from "./DrowpDown";

const MainSection = ({amount, setAmount, countries, fromCountry, setFromCountry, toCountry, setToCountry, swap, clear, convertCurrency, convertedAmount, converting, date})=>{
    return(
        <div className="flex flex-col gap-2">
            <label className="text-sm">المبلغ</label>
            <input type="number" 
            value={amount}
            onChange={(e)=>setAmount(e.target.value)}
            className="p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
            id="amount"
            placeholder="أدخل المبلغ"
            />
            <div className="h-3" />

            <div className="flex items-center gap-3">
                <DrowpDown
                title="من"
                countries={countries}
                country={fromCountry}
                setCountry={setFromCountry}
                />
                <button onClick={swap} className="p-3 border border-dashed rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700">
                    ⇄
                </button>         
                <DrowpDown
                title="الى"
                countries={countries}
                country={toCountry}
                setCountry={setToCountry}
                />
            </div>

            <div className="h-4" />

            {/* buttons */}
            <div className="flex gap-3">
            <button
                onClick={convertCurrency}
                id="convert-btn"
                className={`px-4 py-2 rounded-lg bg-blue-600 text-white shadow
                    ${converting? "animate-pulse": ""}`}
            >
                تحويل
            </button>

            <button
                onClick={clear}
                id="clear-btn"
                className="px-4 py-2 rounded-lg border border-blue-300 text-blue-600"
            >
                مسح
            </button>
            </div>

            { convertedAmount && (<div
            id="result"
            className="mt-4 p-4 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 font-semibold text-slate-600 dark:text-slate-300"
            >
            {convertedAmount}  
            </div>)}

            {date && (<div
            id="rates-info"
            className="text-sm mt-3 text-slate-500 dark:text-slate-400"
            >
            {date}
            </div>)}
        </div>
    );
}

export default MainSection;