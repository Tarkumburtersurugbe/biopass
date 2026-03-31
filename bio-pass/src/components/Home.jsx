import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Fingerprint, Camera } from 'lucide-react';

export function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">BioPass</h1>
        <p className="text-xl text-gray-600 mb-8">Secure Student ID Verification System</p>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Admin Dashboard</h3>
            <p className="text-gray-600 mb-4">Manage students and monitor verification activities</p>
            <Link
              to="/admin"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Access Dashboard
            </Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Student Portal</h3>
            <p className="text-gray-600 mb-4">Register and verify your identity</p>
            <div className="space-y-2">
              <Link
                to="/register"
                className="block bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-colors"
              >
                Register Student
              </Link>
              <Link
                to="/verify"
                className="block bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition-colors"
              >
                Verify Identity
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-6">Verification Methods</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-center space-x-4">
            <Camera className="w-8 h-8 text-blue-600" />
            <div>
              <h3 className="font-semibold">Face Recognition</h3>
              <p className="text-gray-600">Advanced AI-powered facial verification</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Fingerprint className="w-8 h-8 text-green-600" />
            <div>
              <h3 className="font-semibold">Fingerprint Authentication</h3>
              <p className="text-gray-600">Secure biometric fingerprint scanning</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}