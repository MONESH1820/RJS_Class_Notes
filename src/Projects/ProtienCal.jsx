import React, { useState } from 'react';



const ProteinCalculator = () => {
  const [weight, setWeight] = useState('');
  const [activity, setActivity] = useState('sedentary');
  const [protein, setProtein] = useState(null);

  const handleCalculate = () => {
    const weightNum = parseFloat(weight);
    if (isNaN(weightNum) || weightNum <= 0) {
      alert("Please enter a valid weight.");
      return;
    }

    let  multiplier = 0.8;

    switch (activity) {
      case 'sedentary':
        multiplier = 0.8; // bign level
        break;
      case 'moderate':
        multiplier = 1.2; // moderate
        break;
      case 'active':
        multiplier = 1.6; //  active
        break;
      case 'athlete':
        multiplier = 2.0; // active athelete 
        break;
      default:
        multiplier = 0.8;  // bign level
    }

    const proteinNeed = weightNum * multiplier;
    setProtein(proteinNeed.toFixed(1));
  };

  return (

    
    <div className="container mt-5">
      <div className="card p-4">
        <h2 className="text-center mb-4">Protein Intake Calculator</h2>
        
        <div className="form-group mb-3">
          <label>Weight (kg):</label>
          <input
            type="number"
            className="form-control"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter your weight"
          />
        </div>

        <div className="form-group mb-3">
          <label>Activity Level:</label>
          <select
            className="form-control"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
          >
            <option value="sedentary">Sedentary (little or no exercise)</option>
            <option value="moderate">Moderate (exercise 3 - 5 days/week)</option>
            <option value="active">Active (daily exercise)</option>
            <option value="athlete">Athlete (intense training)</option>
          </select>
        </div>

        <button className="btn btn-success w-100" onClick={handleCalculate}>
          Calculate Protein Intake
        </button>

        {protein && (
          <div className="alert alert-success mt-4">
            Recommended Protein Intake: <strong>{protein} grams/day</strong>
          </div>
        )}
      </div>
    </div>

    
  )
}

export default ProteinCalculator;
