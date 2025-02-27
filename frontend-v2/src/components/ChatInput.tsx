// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { FaKeyboard, FaMicrophone, FaFileAlt, FaRegPaperPlane } from 'react-icons/fa';
// import MultiStepForm from './MultiStepForm';

// const InputContainer = styled.div`
//     display: flex;
//     flex-direction: column;
//     position: sticky;
//     bottom: 0px;
//     align-items: center;
//     width: 99%;
//     margin-bottom: -60px;
// `;

// const CustomInputWrapper = styled.div`
//     width: 700px;
//     border: 1px solid #ccc;
//     border-radius: 24px;
//     background-color: #303030;
//     box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
//     flex: 1;
//     padding: 16px;
//     padding-bottom: 5px;
//     display: flex;
//     // align-items: center;
//     flex-direction: column;

// `;

// const CustomInput = styled.textarea`
//     flex: 1;
//     font-size: 16px;
//     min-height: 24px;
//     max-height: 150px;
//     overflow-y: auto;
//     white-space: pre-wrap;
//     background-color: transparent;
//     // color: white;
//     border: none;
//     outline: none;
//     resize: none;
// `;

// const IconRow = styled.div`
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     // border-top: 1px solid #eaeaea;
//     // padding: 8px;
//     padding: 8px 0px;
//     padding-top: 2px;
// `;

// const IconContainer = styled.div<{ active?: boolean }>`
//     display: flex;
//     align-items: center;
//     color: ${({ active }) => (active ? 'grey' : '#7b61ff')};
//     cursor: pointer;
//     border-color: rgb(255 255 255 / 10%);
//     border-width: 1px;
//     border-radius: 9999px;
//     width: 2.25rem;
//     height: 2.25rem;
//     justify-content: center;
//     margin-right: 0.5rem;

//     &:hover {
//         background-color: #5a47cc;
//     }

// `;

// const LeftIcon = styled.div`
//     // margin-right: auto;
// `;

// const RightIcons = styled.div`
//     display: flex;
//     align-items: center;
// `;

// const SendButton = styled.button`
//     background-color: transparent;
//     border: none;
//     color: white;
//     padding: 4px 12px;
//     // border-radius: 12px;
//     width: 2.5rem;
//     height: 2.5rem;
//     border-radius: 9999px;
//     cursor: pointer;
//     display: flex;
//     align-items: center;
//     &:hover {
//         background-color: #5a47cc;
//     }
// `;

// const ChatContainer = styled.div`
//     display: flex;
//     flex-direction: column;
//     width: 700px;
//     overflow-y: auto;
//     padding: 10px;
// `;

// const ChatMessage = styled.div<{ isUser: boolean }>`
//     color: white;
//     padding: 10px;
//     border-radius: 12px;
//     margin: 5px 0;
//     max-width:  ${({ isUser }) => (isUser ? '500px' : '700px')};
//     align-self: ${({ isUser }) => (isUser ? 'flex-end' : 'flex-start')};
//     background-color: ${({ isUser }) => (isUser ? '#404040' : '')};

// `;

// const Heading = styled.h2`
//   font-size: 1.5rem;
//   font-weight: 600;
//   margin-bottom: 16px;
// `;

// const Paragraph = styled.p`
//   font-size: 1rem;
// `;

// const ChatInput = () => {
//     const [showForm, setShowForm] = useState(false);
//     const [isActive, setIsActive] = useState(true);
//     const [input, setInput] = useState('');
//     const [messages, setMessages] = useState([]);
//     const [isThinking, setIsThinking] = useState(false);

//     const handleFileClick = () => {
//         setShowForm(true);  // Trigger the form when file icon is clicked
//         setIsActive(!isActive)
//     };

//     const handleKeyboardClick = () => {
//         setShowForm(false);  // Return to chat input
//     };

//     const handleSendMessage = () => {
//         if (input.trim() === '') return;

//         setMessages([...messages, { text: input, isUser: true }]);
//         setInput('');
//         setIsThinking(true);

//         // Simulate streaming response
//         let responseText = "Curabitur eleifend purus at arcu mattis euismod. Donec eleifend arcu ac commodo lacinia. Quisque a eleifend ex. Vivamus ex odio, vestibulum porttitor tellus nec, ullamcorper vulputate lectus. Fusce fringilla id tortor nec sagittis. Vestibulum placerat nibh nibh, in lacinia justo malesuada non. Ut tincidunt tincidunt lacus. Integer dapibus dolor vel mattis ultrices. Morbi facilisis, tortor vitae fringilla molestie, tellus nisl porttitor elit, pulvinar hendrerit leo nisl et mi. Nunc nisi mauris, mollis id ultricies sed, congue lobortis lacus. In condimentum in erat vitae finibus. Integer varius maximus nulla. Curabitur nec mi ex. Suspendisse a luctus lorem. Duis nec nunc eu ante finibus blandit. Fusce mattis erat luctus tortor faucibus auctor. Nam mollis nibh ac eros ultricies iaculis. Quisque ac lacus sed turpis placerat maximus vitae in sapien. Suspendisse ligula libero, mattis vel massa dignissim, pellentesque sollicitudin mauris. Sed consectetur euismod justo eu tincidunt. Sed vehicula magna sed est iaculis, ac sagittis lectus mollis. Sed ac urna purus. Vestibulum lobortis lacinia lobortis. Mauris dictum nec odio non dapibus. Ut euismod, tellus nec tincidunt viverra, purus sapien varius mauris, eu sagittis augue lacus nec quam. Vestibulum nec justo lacinia sem luctus consectetur. Ut vel mattis massa. Suspendisse sit amet odio vel ligula porttitor porta.";
//         let index = 0;
//         let streamedResponse = '';

//         const interval = setInterval(() => {
//             if (index < responseText.length) {
//                 streamedResponse += responseText[index];
//                 setMessages(prev => [...prev.slice(0, -1), { text: streamedResponse, isUser: false }]);
//                 index++;
//             } else {
//                 clearInterval(interval);
//                 setIsThinking(false);
//             }
//         }, 1);

//         setMessages(prev => [...prev, { text: '', isUser: false }]);
//     };

//     return (
//         <>
//             {messages.length === 0 && !showForm && (
//                 <>
//                     <Heading>Welcome Back!</Heading>
//                     <Paragraph>Here is an overview of your recent activities.</Paragraph>
//                 </>
//             )}

//             {showForm ? (
//                 <MultiStepForm />
//             ) : (
//                 <>
//                     <ChatContainer>
//                         {messages.map((msg, index) => (
//                             <ChatMessage key={index} isUser={msg.isUser}>
//                                 {msg.text || (isThinking && !msg.isUser ? 'Thinking...' : '')}
//                             </ChatMessage>
//                         ))}
//                     </ChatContainer>
//                     <InputContainer>
//                         <CustomInputWrapper>
//                             <CustomInput
//                                 value={input}
//                                 onChange={(e) => setInput(e.target.value)}
//                                 onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
//                                 placeholder="Type a message..."
//                             />
//                             {/* <FaRegPaperPlane onClick={handleSendMessage} style={{ cursor: 'pointer', color: 'white' }} /> */}
//                             <IconRow>
//                                 <LeftIcon onClick={handleKeyboardClick}>
//                                     <IconContainer active={isActive} onClick={() => setIsActive(!isActive)}>
//                                         <FaKeyboard size={20} />
//                                     </IconContainer>
//                                 </LeftIcon>
//                                 <RightIcons>
//                                     <IconContainer active={!isActive} onClick={handleFileClick}>
//                                         <FaFileAlt size={20} />
//                                     </IconContainer>
//                                     <IconContainer active={!isActive} onClick={() => setIsActive(!isActive)}>
//                                         <FaMicrophone size={20} />
//                                     </IconContainer>
//                                     <IconContainer active={!isActive} onClick={handleSendMessage}>
//                                         <FaRegPaperPlane size={20} />
//                                     </IconContainer>
//                                 </RightIcons>
//                             </IconRow>
//                         </CustomInputWrapper>
//                     </InputContainer>
//                 </>
//             )}
//         </>
//     );
// };

// export default ChatInput;

import React, { useState, useEffect, useReducer } from 'react';
import styled from 'styled-components';
import { FaKeyboard, FaMicrophone, FaFileAlt, FaRegPaperPlane } from 'react-icons/fa';
import MultiStepForm from './MultiStepForm';
import { v4 as uuidv4 } from 'uuid';

// Styled Components
const InputContainer = styled.div`
    display: flex;
    flex-direction: column;
    position: sticky;
    bottom: 0px;
    align-items: center;
    width: 99%;
    margin-bottom: -60px;
`;

const CustomInputWrapper = styled.div`
    width: 700px;
    border: 1px solid #ccc;
    border-radius: 24px;
    background-color: #303030;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    flex: 1;
    padding: 16px;
    padding-bottom: 5px;
    display: flex;
    flex-direction: column;
`;

const CustomInput = styled.textarea`
    flex: 1;
    font-size: 16px;
    min-height: 24px;
    max-height: 150px;
    overflow-y: auto;
    white-space: pre-wrap;
    background-color: transparent;
    border: none;
    outline: none;
    resize: none;
`;

const IconRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0px;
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

const ChatContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 700px;
    overflow-y: auto;
    padding: 10px;
`;

const ChatMessage = styled.div<{ isUser: boolean }>`
    color: white;
    padding: 10px;
    border-radius: 12px;
    margin: 5px 0;
    max-width: ${({ isUser }) => (isUser ? '500px' : '700px')};
    align-self: ${({ isUser }) => (isUser ? 'flex-end' : 'flex-start')};
    background-color: ${({ isUser }) => (isUser ? '#404040' : '')};
`;

const LeftIcon = styled.div`
    // margin-right: auto;
`;

const RightIcons = styled.div`
    display: flex;
    align-items: center;
`;

const Heading = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 16px;
`;

const Paragraph = styled.p`
  font-size: 1rem;
`;

// Reducer function for message management
const messageReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_USER_MESSAGE':
            return [...state, { id: action.id, text: action.text, isUser: true }];
        case 'ADD_AI_MESSAGE':
            return [...state, { id: action.id, text: action.text, isUser: false }];
        case 'UPDATE_LAST_AI_MESSAGE':
            return state.map((msg, index) =>
                index === state.length - 1 ? { ...msg, text: action.text } : msg
            );
        default:
            return state;
    }
};

const ChatInput = () => {
    const [showForm, setShowForm] = useState(false);
    const [isActive, setIsActive] = useState(true);
    const [input, setInput] = useState('');
    const [messages, dispatch] = useReducer(messageReducer, []);
    const [isThinking, setIsThinking] = useState(false);

    const handleFileClick = () => {
        setShowForm(true);
        setIsActive(!isActive);
    };

    const handleKeyboardClick = () => {
        setShowForm(false);
    };

    const handleSendMessage = async () => {
        if (input.trim() === '') return;

        const userMessageId = uuidv4();
        dispatch({ type: 'ADD_USER_MESSAGE', id: userMessageId, text: input });

        setInput('');
        setIsThinking(true);

        // Generate unique chat ID for API request
        const chatId = uuidv4();

        try {
            const response = await fetch('http://localhost:3000/event/chat', {
                method: 'POST',
                headers: {
                    'Authorization': 'Bearer your-token-here',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prevQuestion: "Okay, I need some more information.",
                    answer: input,
                    chatId: chatId,
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const responseData = await response.json();
            let responseText = responseData.message || "No response from server";

            const aiMessageId = uuidv4();
            dispatch({ type: 'ADD_AI_MESSAGE', id: aiMessageId, text: '' });

            let index = 0;
            let streamedResponse = '';
            const interval = setInterval(() => {
                if (index < responseText.length) {
                    streamedResponse += responseText[index];
                    dispatch({ type: 'UPDATE_LAST_AI_MESSAGE', text: streamedResponse });
                    index++;
                } else {
                    clearInterval(interval);
                    setIsThinking(false);
                }
            }, 50);

        } catch (error) {
            console.error("Error sending message:", error);
            dispatch({ type: 'ADD_AI_MESSAGE', id: uuidv4(), text: "Error communicating with server." });
            setIsThinking(false);
        }
    };

    return (
        <>
            {messages.length === 0 && !showForm && (
                <>
                    <Heading>Welcome Back!</Heading>
                    <Paragraph>Here is an overview of your recent activities.</Paragraph>
                </>
            )}

            {showForm ? (
                <MultiStepForm />
            ) : (
                <>
                    <ChatContainer>
                        {messages.map((msg, index) => (
                            <ChatMessage key={msg.id} isUser={msg.isUser}>
                                {msg.text || (isThinking && !msg.isUser ? 'Thinking...' : '')}
                            </ChatMessage>
                        ))}
                    </ChatContainer>
                    <InputContainer>
                        <CustomInputWrapper>
                            <CustomInput
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                                placeholder="Type a message..."
                            />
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
                                    <IconContainer active={!isActive} onClick={handleSendMessage}>
                                        <FaRegPaperPlane size={20} />
                                    </IconContainer>
                                </RightIcons>
                            </IconRow>
                        </CustomInputWrapper>
                    </InputContainer>
                </>
            )}
        </>
    );
};

export default ChatInput;
