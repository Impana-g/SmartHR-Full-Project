"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AnalyticsPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/analytics");
      const data = await res.json();
      setAnalytics(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        AI HR Analytics
      </h1>

      <div className="flex justify-center mb-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-purple-600 text-white">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Turnover Risk</th>
              <th className="p-4 text-left">Performance Trend</th>
              <th className="p-4 text-left">AI Recommendation</th>
            </tr>
          </thead>

          <tbody>
            {analytics.map((item: any) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{item.employee_name}</td>
                <td className="p-4 font-semibold text-red-500">
                  {item.turnover_risk}
                </td>
                <td className="p-4">{item.performance_trend}</td>
                <td className="p-4">{item.ai_recommendation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}