import { useEffect, useState } from "react";
import { FaRightLeft } from "react-icons/fa6";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [rates, setRates] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch exchange rates
  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`https://open.er-api.com/v6/latest?base=${fromCurrency}`)
      .then((res) => res.json())
      .then((data) => {
        setRates(data.rates);
      })
      .catch(() => setError("Failed to load exchange rates"))
      .finally(() => setLoading(false));
  }, [fromCurrency]);

  // Convert only on submit
  const handleConvert = (e) => {
    e.preventDefault();

    if (!rates || !rates[toCurrency]) return;

    const converted = (amount * rates[toCurrency]).toFixed(2);
    setResult(converted);
  };

  if (loading) return <p style={{ color: "white" }}>Loading rates...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!rates) return null;

  return (
    <div className="converter">
      <h2>Currency Converter</h2>

      <form onSubmit={handleConvert}>
        <input
          type="number"
          value={amount}
          min="0"
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="dropdowns">
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          >
            {Object.keys(rates).map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>

          <span>
            <FaRightLeft className="swap-icon" />
          </span>

          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          >
            {Object.keys(rates).map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>

        <button type="submit">Convert</button>
      </form>

      {/* Show result ONLY after submit */}
      {result && (
        <h3>
          Result: <span>{result}</span>
        </h3>
      )}
    </div>
  );
}
