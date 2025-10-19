import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const simulateFinancing = async (data: {
  salary: number;
  creditScore: number;
  loanTerm: number;
  downPayment: number;
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/simulate`, data);
    return response.data;
  } catch (error) {
    console.error('Error simulating financing:', error);
    throw error;
  }
};

export const getCarRecommendations = async (preferences: {
  income: number;
  creditScore: number;
  lifestyle: string;
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/recommend`, preferences);
    return response.data;
  } catch (error) {
    console.error('Error fetching car recommendations:', error);
    throw error;
  }
};

export const chatWithAssistant = async (message: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/chat`, { message });
    return response.data;
  } catch (error) {
    console.error('Error chatting with assistant:', error);
    throw error;
  }
};