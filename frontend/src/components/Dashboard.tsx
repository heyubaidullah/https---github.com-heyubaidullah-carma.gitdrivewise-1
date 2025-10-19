import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import { useEffect, useState } from 'react';
import { fetchUserData } from '../utils/api';

const Dashboard: React.FC = () => {
    const [financeData, setFinanceData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            const data = await fetchUserData();
            setFinanceData(data);
            setLoading(false);
        };
        getData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    const barChartData = {
        labels: ['Monthly Payment', 'Total Interest', 'Loan Amount'],
        datasets: [
            {
                label: 'Finance Overview',
                data: [
                    financeData.monthlyPayment,
                    financeData.totalInterest,
                    financeData.loanAmount,
                ],
                backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(54, 162, 235, 0.6)', 'rgba(75, 192, 192, 0.6)'],
            },
        ],
    };

    const pieChartData = {
        labels: ['Principal', 'Interest'],
        datasets: [
            {
                data: [financeData.loanAmount, financeData.totalInterest],
                backgroundColor: ['rgba(255, 206, 86, 0.6)', 'rgba(153, 102, 255, 0.6)'],
            },
        ],
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Personalized Finance Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-100 p-4 rounded-lg">
                    <h3 className="text-xl font-semibold">Finance Overview</h3>
                    <Bar data={barChartData} />
                </div>
                <div className="bg-gray-100 p-4 rounded-lg">
                    <h3 className="text-xl font-semibold">Cost Breakdown</h3>
                    <Pie data={pieChartData} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;