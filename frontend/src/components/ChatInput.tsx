import React, { useState } from 'react';
import styled from 'styled-components';
import { FaKeyboard, FaMicrophone, FaFileAlt, FaRegPaperPlane } from 'react-icons/fa';
import MultiStepForm from './MultiStepForm';

const InputContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 700px;
    border: 1px solid #ccc;
    border-radius: 24px;
    background-color: white;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    position: relative;
    background: #303030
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
    // color: black;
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
    border-color: rgb(255 255 255 / 10%);
    border-width: 1px;
    border-radius: 9999px;
    width: 2.25rem;
    height: 2.25rem;
    justify-content: center;
    margin-right: 0.5rem;

    &:hover {
        background-color: #5a47cc;
    }

`;

const LeftIcon = styled.div`
    // margin-right: auto;
`;

const RightIcons = styled.div`
    display: flex;
    align-items: center;
`;

const SendButton = styled.button`
    background-color: transparent;
    border: none;
    color: white;
    padding: 4px 12px;
    // border-radius: 12px;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 9999px;
    cursor: pointer;
    display: flex;
    align-items: center;
    &:hover {
        background-color: #5a47cc;
    }
`;

const ChatInput: React.FC = () => {
    const [showForm, setShowForm] = useState(false);
    const [isActive, setIsActive] = useState(true);

    const handleFileClick = () => {
        setShowForm(true);  // Trigger the form when file icon is clicked
        setIsActive(!isActive)
    };

    const handleKeyboardClick = () => {
        setShowForm(false);  // Return to chat input
    };

    return (
        <div>
            {showForm ? (
                <MultiStepForm />
            ) : (
                <InputContainer>
                    <CustomInputWrapper>
                        <CustomInput contentEditable placeholder="Type your message..." />
                    </CustomInputWrapper>
                    <IconRow>
                        <LeftIcon onClick={handleKeyboardClick}>
                            <IconContainer active={isActive} onClick={() => setIsActive(!isActive)}>
                                <FaKeyboard size={20} />
                            </IconContainer>
                        </LeftIcon>
                        <RightIcons>
                            <IconContainer active={!isActive} onClick={handleFileClick}>
                                <FaFileAlt size={20} />
                            </IconContainer>
                            <IconContainer active={!isActive} onClick={() => setIsActive(!isActive)}>
                                <FaMicrophone size={20} />
                            </IconContainer>
                            <IconContainer active={!isActive} onClick={() => setIsActive(!isActive)}>
                                <SendButton>
                                    <FaRegPaperPlane size={24} />
                                </SendButton>
                            </IconContainer>
                        </RightIcons>
                    </IconRow>
                </InputContainer>
            )}
        </div>
    );
};

export default ChatInput;
