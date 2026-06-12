/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useId } from "react";
import currencyList from "../data/currencyList";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
      {/* AMOUNT SECTION */}
      <div className="w-1/2">
        <label
          htmlFor={amountInputId}
          className="text-black/40 mb-2 inline-block"
        >
          {label}
        </label>

        <input
          id={amountInputId}
          className="outline-none w-full bg-transparent py-1.5"
          type="number"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
      </div>

      {/* CURRENCY SECTION */}
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/40 mb-2 w-full">Currency Type</p>

        <select
          value={selectCurrency}
          onChange={(e) => onCurrencyChange(e.target.value)}
        >
          {currencyOptions.map((currency) => {
            const data = currencyList?.[currency];

            return (
              <option key={currency} value={currency}>
                {data
                  ? `${data.code}- ${data.currency} - ${data.country}- ${data.flag}`
                  : currency.toUpperCase()}
              </option>
            );
          })}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
