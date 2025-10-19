import React, { useState } from 'react';
import { sendMessage } from '../utils/api'; // Utility function to send messages to the backend

const ChatAssistant: React.FC = () => {
    const [userInput, setUserInput] = useState('');
    const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);

    const handleSend = async () => {
        if (!userInput.trim()) return;

        // Add user message to chat
        setMessages((prev) => [...prev, { sender: 'User', text: userInput }]);
        
        // Clear input field
        setUserInput('');

        // Send user input to the backend and get response
        const response = await sendMessage(userInput);
        
        // Add assistant's response to chat
        setMessages((prev) => [...prev, { sender: 'Assistant', text: response }]);
    };

    return (
        <div className="flex flex-col h-full p-4 bg-white rounded-lg shadow-lg">
            <div className="flex-1 overflow-y-auto">
                {messages.map((msg, index) => (
                    <div key={index} className={`my-2 ${msg.sender === 'User' ? 'text-right' : 'text-left'}`}>
                        <span className={`font-bold ${msg.sender === 'User' ? 'text-blue-500' : 'text-red-500'}`}>
                            {msg.sender}:
                        </span>
                        <span className="ml-2">{msg.text}</span>
                    </div>
                ))}
            </div>
            <div className="flex mt-4">
                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    className="flex-1 p-2 border rounded"
                    placeholder="Ask me anything about financing..."
                />
                <button
                    onClick={handleSend}
                    className="ml-2 p-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default ChatAssistant;