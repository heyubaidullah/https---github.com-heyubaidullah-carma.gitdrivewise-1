import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-red-500 to-black text-white">
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center p-5"
            >
                <h1 className="text-5xl font-bold mb-4">Welcome to DriveWise</h1>
                <p className="text-lg mb-8">
                    Discover personalized Toyota financing options tailored to your lifestyle.
                </p>
                <a href="/dashboard" className="bg-white text-red-500 px-4 py-2 rounded shadow hover:bg-gray-200 transition">
                    Get Started
                </a>
            </motion.div>
        </div>
    );
};

export default Hero;