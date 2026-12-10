
"use client";

import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/config/api";

interface Employee {
  name: string;
  status: string;
  age: number;
  date: string;
}

export default function ApiTestPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/employees`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const data: Employee[] = await response.json();

        setEmployees(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  if (loading) {
    return <div className="p-8">Loading employees...</div>;
  }

  if (error) {
    return (
      <div className="p-8 text-red-600">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        Employees from Backend
      </h1>

      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Status</th>
              <th className="p-4">Age</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee, index) => (
              <tr key={`${employee.name}-${index}`} className="border-b">
                <td className="p-4">{employee.name}</td>
                <td className="p-4">{employee.status}</td>
                <td className="p-4">{employee.age}</td>
                <td className="p-4">{employee.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {employees.length === 0 && (
          <p className="p-4 text-gray-500">
            No employees found.
          </p>
        )}
      </div>
    </div>
  );
}
