import React from 'react';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import CarRecommender from '../components/CarRecommender';
import Simulator from '../components/Simulator';

const LandingPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <Navbar />
            <Hero />
            <div className="flex flex-col items-center justify-center py-10">
                <h2 className="text-2xl font-bold text-gray-800">Discover Your Financing Options</h2>
                <Simulator />
                <CarRecommender />
            </div>
        </div>
    );
};

export default LandingPage;