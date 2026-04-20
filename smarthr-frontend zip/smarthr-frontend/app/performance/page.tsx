"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PerformancePage() {
  const router = useRouter();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchPerformance();
  }, []);

  const fetchPerformance = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/performance");
      const data = await res.json();
      setReviews(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Performance Reviews
      </h1>

      <div className="flex justify-center mb-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Reviewer</th>
              <th className="p-4 text-left">Review Period</th>
              <th className="p-4 text-left">Rating</th>
              <th className="p-4 text-left">Feedback</th>
            </tr>
          </thead>

          <tbody>
            {reviews.map((review: any) => (
              <tr
                key={review.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{review.employee_name}</td>
                <td className="p-4">{review.reviewer_name}</td>
                <td className="p-4">{review.review_period}</td>
                <td className="p-4 font-semibold text-blue-600">
                  {review.overall_rating}/5
                </td>
                <td className="p-4">{review.feedback_comments}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}