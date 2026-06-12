import { useState } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import currencyList from "./data/currencyList";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);

  // currency codes list
  const options = Object.keys(currencyList);

  // swap FIXED
  const swap = () => {
    setFrom(to);
    setTo(from);

    // swap amounts correctly
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  // convert FIXED
  const convert = () => {
    if (!currencyInfo || !currencyInfo[to]) return;

    const result = amount * currencyInfo[to];
    setConvertedAmount(result);
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/6778658/pexels-photo-6778658.jpeg?auto=compress&cs=tinysrgb&w=400')",
      }}
    >
      <div className="w-full max-w-md mx-auto">
        <div className="border rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            {/* FROM */}
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              selectCurrency={from}
              onAmountChange={(val) => setAmount(val)}
              onCurrencyChange={(val) => setFrom(val)}
            />

            {/* SWAP */}
            <div className="relative w-full h-0.5 my-4">
              <button
                type="button"
                onClick={swap}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-3 py-1 rounded-md"
              >
                Swap
              </button>
            </div>

            {/* TO */}
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              selectCurrency={to}
              onCurrencyChange={(val) => setTo(val)}
              amountDisable
            />

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg"
            >
              Convert {from.toUpperCase()} → {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
