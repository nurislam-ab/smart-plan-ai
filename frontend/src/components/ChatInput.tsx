// 3. Chat Input Component (src/components/ChatInput.tsx)
import React, { useState } from 'react';
import styled from 'styled-components';
import { FaKeyboard, FaMicrophone, FaFileAlt } from 'react-icons/fa';

const InputContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 600px;
    border: 1px solid #ccc;
    border-radius: 12px;
    padding: 12px;
    background-color: white;
    padding: 5px
`;

const TextInput = styled.input`
    border: none;
    flex: 1;
    font-size: 16px;
    &:focus {
        outline: none;
    }
`;

const IconContainer = styled.div<{ active?: boolean }>`
    display: flex;
    align-items: center;
    margin-left: 12px;
    color: ${({ active }) => (active ? 'grey' : '#7b61ff')};
    cursor: pointer;
`;

const ChatInput: React.FC = () => {
    const [activeInput, setActiveInput] = useState('text');

    return (
        <div>
            <h2>Are you planning new event?</h2>
            <InputContainer>
                <IconContainer active={activeInput === 'text'} onClick={() => setActiveInput('text')}>
                    <FaKeyboard size={20} />
                </IconContainer>
                <TextInput placeholder="Type your message..." />
                <IconContainer active={activeInput === 'form'} onClick={() => setActiveInput('form')}>
                    <FaFileAlt size={20} />
                </IconContainer>
                <IconContainer active={activeInput === 'voice'} onClick={() => setActiveInput('voice')}>
                    <FaMicrophone size={20} />
                </IconContainer>
            </InputContainer>
        </div>
    );
};

export default ChatInput;