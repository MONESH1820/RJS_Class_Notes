import React, { useState } from 'react';

function FormExample() {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // stops page refresh
    alert(`Form submitted with name: ${name}`);
  };

  return (
    <>
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button type="submit">Submit</button>
    </form>
    </>
  );
}
export default FormExample;