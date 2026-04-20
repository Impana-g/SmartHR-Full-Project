"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Employees() {
  const router = useRouter();
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/employees");
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Employees</h1>

      <button
        onClick={() => router.push("/dashboard")}
        className="bg-green-600 text-white px-4 py-2 mb-4 rounded"
      >
        Go to Dashboard
      </button>

      <table className="table-auto border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">First Name</th>
            <th className="p-2">Last Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Position</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp: any) => (
            <tr key={emp.id}>
              <td className="p-2">{emp.first_name}</td>
              <td className="p-2">{emp.last_name}</td>
              <td className="p-2">{emp.email}</td>
              <td className="p-2">{emp.position}</td>
              <td className="p-2">{emp.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}