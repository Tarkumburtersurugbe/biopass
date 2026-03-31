import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserPlus, Eye, Trash2, Home } from 'lucide-react';

export function AdminDashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // Load students from localStorage (in a real app, this would be an API call)
    const savedStudents = JSON.parse(localStorage.getItem('biopass_students') || '[]');
    setStudents(savedStudents);
  }, []);

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(student => student.id !== id);
    setStudents(updatedStudents);
    localStorage.setItem('biopass_students', JSON.stringify(updatedStudents));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <Link
          to="/"
          className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Users className="w-8 h-8 text-blue-600 mb-2" />
          <h3 className="text-2xl font-bold">{students.length}</h3>
          <p className="text-gray-600">Total Students</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <UserPlus className="w-8 h-8 text-green-600 mb-2" />
          <h3 className="text-2xl font-bold">0</h3>
          <p className="text-gray-600">Active Today</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Eye className="w-8 h-8 text-purple-600 mb-2" />
          <h3 className="text-2xl font-bold">0</h3>
          <p className="text-gray-600">Verifications Today</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Registered Students</h2>
        </div>
        <div className="p-6">
          {students.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No students registered yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">ID</th>
                    <th className="text-left py-2">Name</th>
                    <th className="text-left py-2">Email</th>
                    <th className="text-left py-2">Registration Date</th>
                    <th className="text-left py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} className="border-b">
                      <td className="py-2">{student.id}</td>
                      <td className="py-2">{student.name}</td>
                      <td className="py-2">{student.email}</td>
                      <td className="py-2">{new Date(student.registrationDate).toLocaleDateString()}</td>
                      <td className="py-2">
                        <button
                          onClick={() => deleteStudent(student.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                          title="Delete Student"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}