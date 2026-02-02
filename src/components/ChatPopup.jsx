import { useState, useEffect, useRef } from "react";
import SockJS from "sockjs-client";
import Stomp from "stompjs";
import "./css/ChatPopup.css";

export default function ChatPopup({ isOpen, onClose }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [stompClient, setStompClient] = useState(null);
    const scrollRef = useRef(null);

    const currentUsername = (() => {
        const token = localStorage.getItem("token");
        if (!token) return null;
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));
            return JSON.parse(jsonPayload).sub; 
        } catch (e) {
            return null;
        }
    })();

    useEffect(() => {
        if (!isOpen) return;

        const socket = new SockJS("http://localhost:8080/ws/chat");
        const client = Stomp.over(socket);
        const token = localStorage.getItem("token");

        client.debug = null;

        client.connect(
            { "Authorization": "Bearer " + token },
            (frame) => {
                setStompClient(client);
                client.subscribe("/topic/public", (payload) => {
                    const newMessage = JSON.parse(payload.body);
                    setMessages((prev) => [...prev, newMessage]);
                });
            },
            (error) => {
                console.error("STOMP error", error);
            }
        );

        return () => {
            if (client && client.connected) client.disconnect();
        };
    }, [isOpen]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (input.trim() && stompClient?.connected) {
            const chatMessage = { content: input };
            stompClient.send("/app/chat.send", {}, JSON.stringify(chatMessage));
            setInput("");
        }
    };

    if (!isOpen) return null;

    return (
        <div className="chat-popup-card">
            <div className="chat-header">
                <span>Global Chat</span>
                <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="chat-messages" ref={scrollRef}>
                {messages.map((msg, index) => {
                    const isOwnMessage = msg.username === currentUsername;
                    return (
                        <div 
                            key={index} 
                            className={`message-wrapper ${isOwnMessage ? "own" : "others"}`}
                        >
                            <div className="message-item">
                                {!isOwnMessage && <span className="user-tag">{msg.username}</span>}
                                <p className="text-content">{msg.content}</p>
                                <small className="chat-time">
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </small>
                            </div>
                        </div>
                    );
                })}
            </div>
            <form className="chat-input" onSubmit={handleSendMessage}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                />
                <button type="submit">Send</button>
            </form>
        </div>
    );
}