"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [employeeCount, setEmployeeCount] = useState(0);

  useEffect(() => {
    fetchEmployeeCount();
  }, []);

  const fetchEmployeeCount = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/employees/count");
      const data = await res.json();
      setEmployeeCount(data.total);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">
        SmartHR Dashboard
      </h1>

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        <button
          onClick={() => router.push("/employees")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow"
        >
          Employees
        </button>

        <button
          onClick={() => router.push("/leaves")}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow"
        >
          Leave Management
        </button>

        <button
          onClick={() => router.push("/performance")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow"
        >
          Performance
        </button>

        <button
          onClick={() => router.push("/payroll")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg shadow"
        >
          Payroll
        </button>

        <button
          onClick={() => router.push("/analytics")}
          className="bg-pink-600 text-white px-6 py-3 rounded-lg shadow"
        >
          AI Analytics
        </button>

        <button
          onClick={() => router.push("/login")}
          className="bg-red-600 text-white px-6 py-3 rounded-lg shadow"
        >
          Logout
        </button>
      </div>

      {/* Dashboard Cards */}
      <div className="grid md:grid-cols-5 gap-6">
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold">Total Employees</h2>
          <p className="text-3xl font-bold mt-4 text-blue-600">
            {employeeCount}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold">Pending Leaves</h2>
          <p className="text-3xl font-bold mt-4 text-purple-600">2+</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold">Performance Reviews</h2>
          <p className="text-3xl font-bold mt-4 text-indigo-600">5+</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold">Payroll Records</h2>
          <p className="text-3xl font-bold mt-4 text-green-600">3+</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold">AI Insights</h2>
          <p className="text-3xl font-bold mt-4 text-pink-600">1+</p>
        </div>
      </div>
    </div>
  );
}