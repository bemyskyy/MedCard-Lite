import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import PatientsPage from './pages/PatientsPage';
import PatientDetailsPage from './pages/PatientDetailsPage';
import ProfilePage from './pages/ProfilePage';
import DoctorsPage from './pages/DoctorsPage';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />

                <Route 
                    path="/" 
                    element={
                        <PrivateRoute>
                            <HomePage />
                        </PrivateRoute>
                    } 
                />

                <Route 
                    path="/patients" 
                    element={
                        <PrivateRoute>
                            <PatientsPage />
                        </PrivateRoute>
                    } 
                />

                <Route 
                    path="/patients/:id" 
                    element={
                        <PrivateRoute>
                            <PatientDetailsPage />
                        </PrivateRoute>
                    } 
                />

                <Route
                    path="/profile"
                    element={
                        <PrivateRoute>
                            <ProfilePage />
                        </PrivateRoute>
                    } 
                />

                <Route
                    path="/doctors"
                    element={
                        <PrivateRoute>
                            <DoctorsPage />
                        </PrivateRoute>
                    } 
                />
            </Routes>
        </Router>
    );
}

export default App;
