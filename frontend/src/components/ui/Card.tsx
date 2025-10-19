import React from 'react';

interface CardProps {
  title: string;
  content: React.ReactNode;
  footer?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, content, footer }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 m-4 transition-transform transform hover:scale-105">
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      <div className="mt-2 text-gray-600">{content}</div>
      {footer && <div className="mt-4 border-t pt-2">{footer}</div>}
    </div>
  );
};

export default Card;