"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Leaves() {
  const router = useRouter();

  const [employeeName, setEmployeeName] = useState("");
  const [leaveType, setLeaveType] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = async () => {
    if (!employeeName || !leaveType || !reason) {
      alert("Please fill all fields ❌");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/leaves/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employee_name: employeeName,
          leave_type: leaveType,
          start_date: "2026-04-20",
          end_date: "2026-04-22",
          reason: reason,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Leave Applied Successfully ✅");
        setEmployeeName("");
        setLeaveType("");
        setReason("");
        router.push("/dashboard");
      } else {
        alert(data.message || "Leave Apply Failed");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Leave Request</h1>

      <input
        type="text"
        placeholder="Employee Name"
        value={employeeName}
        onChange={(e) => setEmployeeName(e.target.value)}
        className="border p-2 mb-3 w-full"
      />

      <input
        type="text"
        placeholder="Leave Type (Sick Leave / Casual Leave)"
        value={leaveType}
        onChange={(e) => setLeaveType(e.target.value)}
        className="border p-2 mb-3 w-full"
      />

      <input
        type="text"
        placeholder="Enter Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        className="border p-2 mb-3 w-full"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Submit Leave
      </button>

      <br />

      <button
        onClick={() => router.push("/dashboard")}
        className="bg-gray-600 text-white px-4 py-2 rounded"
      >
        Back to Dashboard
      </button>
    </div>
  );
}