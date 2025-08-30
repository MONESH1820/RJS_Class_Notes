import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const totalFee = 10000;

const initialStudents = [
  { rollNo: 1, name: "Monesh", paid: 8000 },
  { rollNo: 2, name: "Aravithen", paid: 10000 },
  { rollNo: 3, name: "Prabhu", paid: 7000 },
  { rollNo: 4, name: "Sunil", paid: 9500 },
  { rollNo: 5, name: "Ravi", paid: 5000 },
  { rollNo: 6, name: "Divya", paid: 10000 },
  { rollNo: 7, name: "Vikram", paid: 6000 },
  { rollNo: 8, name: "Sneha", paid: 10000 },
  { rollNo: 9, name: "Rahul", paid: 3000 },
  { rollNo: 10, name: "Anjali", paid: 7500 },
];

function FeesMangement() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = initialStudents.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.toString().includes(searchTerm)
  );

  const totalPaid = filteredStudents.reduce((acc, student) => acc + student.paid, 0);
  const totalUnpaid = filteredStudents.reduce((acc, student) => acc + (totalFee - student.paid), 0);

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-danger">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Credo Systemz - Fees Management</a>
        </div>
      </nav>

      <div className="container mt-4">


        {/* Search bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by name or roll no"
            className="form-control"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Table */}
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Paid (₹)</th>
              <th>Unpaid (₹)</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.rollNo}>
                <td>{student.rollNo}</td>
                <td>{student.name}</td>
                <td className="text-success">{student.paid}</td>
                <td className={student.paid === totalFee ? "text-muted" : "text-danger"}>
                  {totalFee - student.paid}
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center text-danger">No students found</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Summary */}
        <div className="mt-4 p-3 border bg-light">
          <h5>Summary</h5>
          <p><strong>Total Paid:</strong> ₹{totalPaid}</p>
          <p><strong>Total Unpaid:</strong> ₹{totalUnpaid}</p>
        </div>
      </div>
    </div>
  );
}

export default FeesMangement;
