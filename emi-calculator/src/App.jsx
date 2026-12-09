
import { useState } from "react";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(10);
  const [tenure, setTenure] = useState(5);
  const [tenureUnit, setTenureUnit] = useState("Yr");

  // Currency formatting
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // EMI calculation
  const calculateEMI = () => {
    if (
      loanAmount === "" ||
      interestRate === "" ||
      tenure === ""
    ) {
      return null;
    }
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const months =
      Number(tenure) * (tenureUnit === "Yr" ? 12 : 1);

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(months) ||
      principal <= 0 ||
      annualRate < 0 ||
      annualRate > 100 ||
      months <= 0 ||
      months > 600
    ) {
      return null;
    }

    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const power = Math.pow(1 + monthlyRate, months);

      emi =
        (principal * monthlyRate * power) /
        (power - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
      emi,
      totalPayment,
      totalInterest,
      principal,
    };
  };

  const result = calculateEMI();

  const principalPercentage = result
    ? (result.principal / result.totalPayment) * 100
    : 0;

  const interestPercentage = 100 - principalPercentage;

  return (
    <div className="app-container">

      {/* Page Heading */}
      <header className="page-header">
        <h1>Loan EMI calculator</h1>
        <p>
          See what you will pay each month before you borrow.
        </p>
      </header>

      {/* Calculator Layout */}
      <main className="calculator-layout">

        {/* Left Input Card */}
        <section className="input-card">

          {/* Loan Amount */}
          <div className="form-group">
            <label htmlFor="loanAmount">Loan amount</label>

            <div className="input-wrapper">
              <span className="input-symbol">₹</span>

              <input
                id="loanAmount"
                type="number"
                min="1"
                max="10000000"
                value={loanAmount}
                onChange={(e) =>
                  setLoanAmount(e.target.value)
                }
              />
            </div>

            <input
              className="range-slider"
              type="range"
              min="10000"
              max="10000000"
              step="10000"
              value={Math.min(
                10000000,
                Math.max(10000, Number(loanAmount) || 10000)
              )}
              onChange={(e) =>
                setLoanAmount(e.target.value)
              }
              aria-label="Adjust loan amount"
            />
          </div>

          {/* Interest Rate */}
          <div className="form-group">
            <label htmlFor="interestRate">
              Interest rate (per year)
            </label>

            <div className="input-wrapper">
              <input
                id="interestRate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={interestRate}
                onChange={(e) =>
                  setInterestRate(e.target.value)
                }
              />

              <span className="input-symbol">%</span>
            </div>

            <input
              className="range-slider"
              type="range"
              min="0"
              max="30"
              step="0.1"
              value={Math.min(
                30,
                Math.max(0, Number(interestRate) || 0)
              )}
              onChange={(e) =>
                setInterestRate(e.target.value)
              }
              aria-label="Adjust interest rate"
            />
          </div>

          {/* Tenure */}
          <div className="form-group">
            <label htmlFor="tenure">Tenure</label>

            <div className="tenure-wrapper">

              <input
                id="tenure"
                type="number"
                min="1"
                max={tenureUnit === "Yr" ? 50 : 600}
                value={tenure}
                onChange={(e) =>
                  setTenure(e.target.value)
                }
              />

              <div className="tenure-toggle">
                <button
                  className={
                    tenureUnit === "Yr" ? "active" : ""
                  }
                  onClick={() => setTenureUnit("Yr")}
                  type="button"
                >
                  Yr
                </button>

                <button
                  className={
                    tenureUnit === "Mo" ? "active" : ""
                  }
                  onClick={() => setTenureUnit("Mo")}
                  type="button"
                >
                  Mo
                </button>
              </div>

            </div>
          </div>

          {/* Validation */}
          {!result && (
            <p className="error-message">
              Please enter valid loan details.
              Amount must be positive, interest 0–100%,
              and tenure must be between 1 and 600 months.
            </p>
          )}

        </section>

        {/* Right Result Card */}
        <section className="result-card">

          <p className="result-heading">Monthly EMI</p>

          <h2 className="emi-amount">
            {result ? formatCurrency(result.emi) : "—"}
          </h2>

          {result && (
            <>
              {/* Principal and Interest Bar */}
              <div className="breakdown-bar">
                <div
                  className="principal-bar"
                  style={{
                    width: `${principalPercentage}%`,
                  }}
                />

                <div
                  className="interest-bar"
                  style={{
                    width: `${interestPercentage}%`,
                  }}
                />
              </div>

              {/* Legend */}
              <div className="legend">
                <div className="legend-item">
                  <span className="legend-dot principal-dot" />
                  <span>Principal</span>
                </div>

                <div className="legend-item">
                  <span className="legend-dot interest-dot" />
                  <span>Interest</span>
                </div>
              </div>

              {/* Results */}
              <div className="result-details">

                <div className="result-row">
                  <span>Principal amount</span>
                  <strong>
                    {formatCurrency(result.principal)}
                  </strong>
                </div>

                <div className="result-row">
                  <span>Total interest</span>
                  <strong>
                    {formatCurrency(result.totalInterest)}
                  </strong>
                </div>

                <div className="result-row">
                  <span>Total payment</span>
                  <strong>
                    {formatCurrency(result.totalPayment)}
                  </strong>
                </div>

              </div>
            </>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
