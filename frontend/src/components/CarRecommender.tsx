import React, { useEffect, useState } from 'react';
import { CarRecommendation } from '../utils/types';
import { fetchRecommendations } from '../utils/api';

const CarRecommender: React.FC<{ income: number; creditScore: number; preferences: string[] }> = ({ income, creditScore, preferences }) => {
    const [recommendations, setRecommendations] = useState<CarRecommendation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getRecommendations = async () => {
            try {
                const data = await fetchRecommendations({ income, creditScore, preferences });
                setRecommendations(data);
            } catch (err) {
                setError('Failed to fetch recommendations');
            } finally {
                setLoading(false);
            }
        };

        getRecommendations();
    }, [income, creditScore, preferences]);

    if (loading) {
        return <div>Loading recommendations...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="mt-4">
            <h2 className="text-xl font-bold">Recommended Toyota Models</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendations.map((car) => (
                    <div key={car.id} className="bg-white shadow-md rounded-lg p-4">
                        <h3 className="font-semibold">{car.model_name}</h3>
                        <p>Budget Range: {car.budget_range}</p>
                        <p>Lifestyle Tag: {car.lifestyle_tag}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CarRecommender;