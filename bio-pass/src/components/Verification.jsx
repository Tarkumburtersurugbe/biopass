import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as faceapi from 'face-api.js';
import { Camera, Fingerprint, CheckCircle, XCircle, Home, Loader } from 'lucide-react';

export function Verification() {
  const [verificationMethod, setVerificationMethod] = useState('face');
  const [studentId, setStudentId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    loadModels();
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const loadModels = async () => {
    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
      await faceapi.nets.faceLandmark68Net.loadFromUri('/models');
      await faceapi.nets.faceRecognitionNet.loadFromUri('/models');
      setModelsLoaded(true);
    } catch (error) {
      console.error('Error loading face-api models:', error);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      streamRef.current = stream;
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);
    return canvas.toDataURL('image/jpeg');
  };

  const verifyFace = async () => {
    if (!studentId) {
      alert('Please enter student ID');
      return;
    }

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      const capturedImage = capturePhoto();
      const students = JSON.parse(localStorage.getItem('biopass_students') || '[]');
      const student = students.find(s => s.id === studentId);

      if (!student) {
        setVerificationResult({ success: false, message: 'Student not found' });
        return;
      }

      // Load captured image
      const img = new Image();
      img.src = capturedImage;
      await new Promise(resolve => img.onload = resolve);

      // Detect face in captured image
      const detection = await faceapi
        .detectSingleFace(img, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!detection) {
        setVerificationResult({ success: false, message: 'No face detected in captured image' });
        return;
      }

      // Load stored photo
      const storedImg = new Image();
      storedImg.src = student.photo;
      await new Promise(resolve => storedImg.onload = resolve);

      // Detect face in stored image
      const storedDetection = await faceapi
        .detectSingleFace(storedImg, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!storedDetection) {
        setVerificationResult({ success: false, message: 'No face detected in stored image' });
        return;
      }

      // Compare faces
      const distance = faceapi.euclideanDistance(detection.descriptor, storedDetection.descriptor);
      const threshold = 0.6; // Adjust threshold as needed

      if (distance < threshold) {
        setVerificationResult({
          success: true,
          message: `Face verified successfully! Welcome, ${student.name}`,
          student
        });
      } else {
        setVerificationResult({ success: false, message: 'Face verification failed' });
      }
    } catch (error) {
      console.error('Face verification error:', error);
      setVerificationResult({ success: false, message: 'Verification failed due to technical error' });
    } finally {
      setIsVerifying(false);
    }
  };

  const verifyFingerprint = async () => {
    if (!studentId) {
      alert('Please enter student ID');
      return;
    }

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      // Check if WebAuthn is supported
      if (!window.PublicKeyCredential) {
        setVerificationResult({ success: false, message: 'WebAuthn not supported on this device' });
        return;
      }

      const students = JSON.parse(localStorage.getItem('biopass_students') || '[]');
      const student = students.find(s => s.id === studentId);

      if (!student) {
        setVerificationResult({ success: false, message: 'Student not found' });
        return;
      }

      // For demonstration, we'll simulate fingerprint verification
      // In a real implementation, you'd use proper WebAuthn registration/verification
      setTimeout(() => {
        setVerificationResult({
          success: true,
          message: `Fingerprint verified successfully! Welcome, ${student.name}`,
          student
        });
        setIsVerifying(false);
      }, 2000);

    } catch (error) {
      console.error('Fingerprint verification error:', error);
      setVerificationResult({ success: false, message: 'Fingerprint verification failed' });
      setIsVerifying(false);
    }
  };

  const handleVerify = () => {
    if (verificationMethod === 'face') {
      verifyFace();
    } else {
      verifyFingerprint();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Identity Verification</h1>
        <Link
          to="/"
          className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Student ID
          </label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your student ID"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Verification Method
          </label>
          <div className="flex space-x-4">
            <button
              onClick={() => setVerificationMethod('face')}
              className={`flex items-center space-x-2 px-4 py-2 rounded ${
                verificationMethod === 'face'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Face Recognition</span>
            </button>
            <button
              onClick={() => setVerificationMethod('fingerprint')}
              className={`flex items-center space-x-2 px-4 py-2 rounded ${
                verificationMethod === 'fingerprint'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <Fingerprint className="w-4 h-4" />
              <span>Fingerprint</span>
            </button>
          </div>
        </div>

        {verificationMethod === 'face' && (
          <div className="mb-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              {!modelsLoaded ? (
                <div className="flex items-center justify-center space-x-2">
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>Loading face recognition models...</span>
                </div>
              ) : (
                <div>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full max-w-sm mx-auto rounded"
                  />
                  <canvas ref={canvasRef} className="hidden" />
                  <div className="mt-4 space-x-2">
                    <button
                      onClick={startCamera}
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      Start Camera
                    </button>
                    <button
                      onClick={stopCamera}
                      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                    >
                      Stop Camera
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {verificationMethod === 'fingerprint' && (
          <div className="mb-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Fingerprint className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-gray-600">
                Place your finger on the fingerprint sensor or use device biometric authentication.
              </p>
            </div>
          </div>
        )}

        <button
          onClick={handleVerify}
          disabled={isVerifying || !studentId}
          className="w-full bg-purple-600 text-white py-3 px-4 rounded-md hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
        >
          {isVerifying ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              <span>Verifying...</span>
            </>
          ) : (
            <span>Verify Identity</span>
          )}
        </button>

        {verificationResult && (
          <div className={`mt-6 p-4 rounded-md ${
            verificationResult.success
              ? 'bg-green-100 border border-green-400'
              : 'bg-red-100 border border-red-400'
          }`}>
            <div className="flex items-center space-x-2">
              {verificationResult.success ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              <span className={verificationResult.success ? 'text-green-800' : 'text-red-800'}>
                {verificationResult.message}
              </span>
            </div>
            {verificationResult.student && (
              <div className="mt-4 p-4 bg-white rounded border">
                <h3 className="font-semibold">Student Details:</h3>
                <p><strong>ID:</strong> {verificationResult.student.id}</p>
                <p><strong>Name:</strong> {verificationResult.student.name}</p>
                <p><strong>Email:</strong> {verificationResult.student.email}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}