"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PayrollPage() {
  const router = useRouter();
  const [payroll, setPayroll] = useState([]);

  useEffect(() => {
    fetchPayroll();
  }, []);

  const fetchPayroll = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/payroll");
      const data = await res.json();
      setPayroll(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Payroll Management
      </h1>

      <div className="flex justify-center mb-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-md"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Salary</th>
              <th className="p-4 text-left">Payment Month</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {payroll.map((item: any) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{item.employee_name}</td>
                <td className="p-4 font-semibold text-green-600">
                  ₹ {item.salary_amount}
                </td>
                <td className="p-4">{item.payment_month}</td>
                <td className="p-4">{item.payment_status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}