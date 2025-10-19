import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
    return (
        <nav className="bg-black text-white p-4 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
                <div className="text-lg font-bold">
                    <Link to="/" className="hover:text-red-500">DriveWise</Link>
                </div>
                <div className="space-x-4">
                    <Link to="/" className="hover:text-red-500">Home</Link>
                    <Link to="/dashboard" className="hover:text-red-500">Dashboard</Link>
                    <Link to="/chat" className="hover:text-red-500">Chat</Link>
                    <Link to="/about" className="hover:text-red-500">About</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;