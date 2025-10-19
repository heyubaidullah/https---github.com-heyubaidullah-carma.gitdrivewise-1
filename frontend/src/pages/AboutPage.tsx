import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold text-red-600 mb-4">About DriveWise</h1>
            <p className="text-lg text-center max-w-2xl mb-4">
                DriveWise is an AI-powered Toyota Financing Advisor designed to help users discover personalized financing and leasing options based on their income, credit score, and lifestyle. 
                Our platform combines smart finance simulations, AI-powered chat guidance, and tailored car recommendations to make the financing process seamless and user-friendly.
            </p>
            <p className="text-lg text-center max-w-2xl mb-4">
                Whether you're looking to lease or finance your next Toyota, DriveWise provides the insights and tools you need to make informed decisions. 
                Join us on this journey to simplify car financing and empower your automotive choices!
            </p>
        </div>
    );
};

export default AboutPage;