import { useEffect, useState } from "react";
import Header from "./header";
import MainSection from "./main";
import Aside from "./Aside";

const CurrencyConvertor = () => {
  // states
  const [dark, setDark] = useState(true);
  const [amount, setAmount] = useState("");
  const [countries, setCountries] = useState([]);
  const [fromCountry, setFromCountry] = useState("USD");
  const [toCountry, setToCountry] = useState("EUR");
  const [convertedAmount, setConvertedAmount] = useState("");
  const [converting, setConverting] = useState(false);
  const [date, setDate] = useState("");

  // methods
  const swap = () => {
    const temp = fromCountry;
    setFromCountry(toCountry);
    setToCountry(temp);
  };

  const clear = () => {
    setAmount("");
  };

  const convertCurrency = async () => {
    // https://api.frankfurter.dev/v1/latest?amount=1&from=USD&to=INR
    if(!amount) return;

    setConverting(true);
    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${fromCountry}&to=${toCountry}`
      );
      const data = await response.json();
      setConvertedAmount(data.rates[toCountry] + " " + toCountry)
      setDate("date " + data.date);
    } catch (error) {
      console.log(error);
    }
    finally{
        setConverting(false);
    }
  };

  // useEffect
  useEffect(() => {
    const fetchData = async () => {
      // https://api.frankfurter.dev/v1/currencies
      try {
        const response = await fetch("https://api.frankfurter.dev/v1/currencies");
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-6">
        <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
          {/* site header */}
          <Header dark={dark} setDark={setDark} />
          {/* site main */}
          <main className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MainSection
              amount={amount}
              setAmount={setAmount}
              countries={countries}
              fromCountry={fromCountry}
              setFromCountry={setFromCountry}
              toCountry={toCountry}
              setToCountry={setToCountry}
              swap={swap}
              clear={clear}
              convertCurrency={convertCurrency}
              convertedAmount={convertedAmount}
              converting={converting}
              date={date}
            />
            <Aside />
          </main>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConvertor;
