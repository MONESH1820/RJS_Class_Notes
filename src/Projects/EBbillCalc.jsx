import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const EbCalculator = () => {
  const [units, setUnits] = useState('');
  const [bill, setBill] = useState(null);

  const calculateBill = () => {
    const unitsConsumed = parseFloat(units);
    if (isNaN(unitsConsumed) || unitsConsumed < 0) {
      alert('Please enter valid units');
      return;
    }

    let total = 0;

    if (unitsConsumed <= 100) {
      total = 0;
    } else if (unitsConsumed <= 200) {
      total = (unitsConsumed - 100) * 2;
    } else if (unitsConsumed <= 500) {
      total = (100 * 2) + (unitsConsumed - 200) * 4;
    } else {
      total = (100 * 2) + (300 * 4) + (unitsConsumed - 500) * 6;
    }

    setBill(total.toFixed(2));
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h2 className="text-center mb-4">Electricity Bill Calculator</h2>

        <div className="form-group mb-3">
          <label>Enter Units Consumed:</label>
          <input
            type="number"
            className="form-control"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            placeholder="e.g. 350"
          />
        </div>

        <button className="btn btn-warning w-100" onClick={calculateBill}>
          Calculate Bill
        </button>

        {bill !== null && (
          <div className="alert alert-info mt-4">
            Total Electricity Bill: ₹<strong>{bill}</strong>
          </div>
        )}
      </div>
    </div>

      );
};

export default EbCalculator

