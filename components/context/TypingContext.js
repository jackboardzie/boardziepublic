import React, { createContext, useContext, useState } from 'react';

const TypingContext = createContext();

export const TypingProvider = ({ children }) => {
    const [typingStatus, setTypingStatus] = useState({});

    const setTyping = (conversationId, userId, isTyping) => {
        setTypingStatus((prevStatus) => ({
            ...prevStatus,
            [conversationId]: { ...prevStatus[conversationId], [userId]: isTyping },
        }));
    };

    return (
        <TypingContext.Provider value={{ typingStatus, setTyping }}>
            {children}
        </TypingContext.Provider>
    );
};

export const useTyping = () => useContext(TypingContext);
