// 3. Chat Input Component (src/components/ChatInput.tsx)
import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { FaKeyboard, FaMicrophone, FaFileAlt, FaRegPaperPlane } from 'react-icons/fa';

const InputContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 700px;
    border: 1px solid #ccc;
    border-radius: 24px;
    background-color: white;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    position: relative;
`;

const CustomInputWrapper = styled.div`
    flex: 1;
    padding: 16px;
    padding-bottom: 5px;
    display: flex;
    align-items: center;
`;

const CustomInput = styled.div`
    flex: 1;
    font-size: 16px;
    min-height: 24px;
    max-height: 150px;
    overflow-y: auto;
    white-space: pre-wrap;
    background-color: transparent;
    color: black;
    border: none;
    outline: none;
`;

const IconRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    // border-top: 1px solid #eaeaea;
    padding: 8px 16px;
    padding-top: 2px;
`;

const IconContainer = styled.div<{ active?: boolean }>`
    display: flex;
    align-items: center;
    color: ${({ active }) => (active ? 'grey' : '#7b61ff')};
    cursor: pointer;
`;

const LeftIcon = styled(IconContainer)`
    margin-right: auto;
`;

const RightIcons = styled.div`
    display: flex;
    align-items: center;
`;

const SendButton = styled.button`
    background-color: #7b61ff;
    border: none;
    color: white;
    padding: 8px 12px;
    border-radius: 12px;
    cursor: pointer;
    display: flex;
    align-items: center;
    &:hover {
        background-color: #5a47cc;
    }
`;

const ChatInput: React.FC = () => {
    const [message, setMessage] = useState('');
    const inputRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.innerHTML = message;
        }
    }, [message]);

    const handleSend = () => {
        if (message.trim()) {
            console.log('Message sent:', message);
            setMessage('');
        }
    };

    const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
        setMessage(e.currentTarget.innerText);
    };

    return (
      <div>
        <h2>Are you planning new event?</h2>
        <InputContainer>
            <CustomInputWrapper>
                <CustomInput
                    ref={inputRef}
                    contentEditable
                    onInput={handleInput}
                    placeholder="Type your message..."
                />
            </CustomInputWrapper>
            <IconRow>
                <LeftIcon active>
                    <FaKeyboard size={20} />
                </LeftIcon>
                <RightIcons>
                    <IconContainer>
                        <FaFileAlt size={20} />
                    </IconContainer>
                    <IconContainer>
                        <FaMicrophone size={20} />
                    </IconContainer>
                    <SendButton onClick={handleSend}>
                        <FaRegPaperPlane size={16} />
                    </SendButton>
                </RightIcons>
            </IconRow>
        </InputContainer>
      </div>
    );
};

export default ChatInput;