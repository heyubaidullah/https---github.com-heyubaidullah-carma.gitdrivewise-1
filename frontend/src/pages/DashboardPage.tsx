import React, { useEffect, useState } from 'react';
import Dashboard from '../components/Dashboard';
import Simulator from '../components/Simulator';
import { fetchUserData } from '../utils/api';

const DashboardPage: React.FC = () => {
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const getUserData = async () => {
            try {
                const data = await fetchUserData();
                setUserData(data);
            } catch (error) {
                console.error('Error fetching user data:', error);
            } finally {
                setLoading(false);
            }
        };

        getUserData();
    }, []);

    if (loading) {
        return <div className="text-center">Loading...</div>;
    }

    return (
        <div className="flex flex-col items-center">
            <h1 className="text-2xl font-bold mb-4">Personalized Finance Dashboard</h1>
            <Simulator userData={userData} />
            <Dashboard userData={userData} />
        </div>
    );
};

export default DashboardPage;