import React, { useState } from 'react';
import ChatAssistant from '../components/ChatAssistant';

const ChatPage: React.FC = () => {
    const [userInput, setUserInput] = useState('');
    const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);

    const handleSend = () => {
        if (userInput.trim()) {
            const newMessage = { sender: 'User', text: userInput };
            setMessages((prev) => [...prev, newMessage]);
            setUserInput('');

            // Here you would typically send the user input to the backend API
            // and receive a response to display in the chat.
            // For now, we will simulate a response.
            setTimeout(() => {
                const botResponse = { sender: 'Bot', text: 'This is a simulated response.' };
                setMessages((prev) => [...prev, botResponse]);
            }, 1000);
        }
    };

    return (
        <div className="flex flex-col h-screen p-4 bg-gray-100">
            <h1 className="text-2xl font-bold text-center mb-4">AI Finance Coach</h1>
            <div className="flex-1 overflow-auto bg-white rounded-lg shadow-md p-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`mb-2 ${msg.sender === 'User' ? 'text-right' : 'text-left'}`}>
                        <span className={`font-semibold ${msg.sender === 'User' ? 'text-blue-600' : 'text-gray-800'}`}>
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
                    className="flex-1 border rounded-lg p-2"
                    placeholder="Type your message..."
                />
                <button
                    onClick={handleSend}
                    className="ml-2 bg-red-600 text-white rounded-lg px-4 py-2"
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default ChatPage;