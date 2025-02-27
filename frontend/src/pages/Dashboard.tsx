// 5. Dashboard Page (src/pages/Dashboard.tsx)
import React from 'react';
import styled from 'styled-components';
import ChatInput from '../components/ChatInput';

const Section = styled.section`
  padding: 50px 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  // height: calc(100% - 10px);
  // overflow-y: scroll;
`;

const Dashboard: React.FC = () => {
  return (
    <Section>
      <ChatInput />
    </Section>
  );
};

export default Dashboard;