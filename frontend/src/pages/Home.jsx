import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, isAdmin, isStaff, isCustomer } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to SalonPro
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Professional salon management made easy
        </p>
        
        {!isAuthenticated ? (
          <div className="space-x-4">
            <Link
              to="/register"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-lg font-medium"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-white hover:bg-gray-50 text-indigo-600 border border-indigo-600 px-6 py-3 rounded-md text-lg font-medium"
            >
              Login
            </Link>
          </div>
        ) : (
          <div className="space-x-4">
            {isCustomer && (
              <Link
                to="/book-appointment"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-lg font-medium"
              >
                Book Appointment
              </Link>
            )}
            {isStaff && (
              <Link
                to="/staff/dashboard"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-lg font-medium"
              >
                View Schedule
              </Link>
            )}
            {isAdmin && (
              <Link
                to="/admin/dashboard"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-lg font-medium"
              >
                Admin Dashboard
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">For Customers</h3>
          <p className="text-gray-600">
            Book appointments, view your history, and manage your salon visits with ease.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">For Staff</h3>
          <p className="text-gray-600">
            Manage your schedule, view appointments, and provide excellent service.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">For Admins</h3>
          <p className="text-gray-600">
            Oversee operations, manage staff and services, and view business analytics.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;