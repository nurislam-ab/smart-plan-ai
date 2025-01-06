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
  height: calc(100% - 100px);
  overflow-y: scroll;
`;

const Heading = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 16px;
`;

const Paragraph = styled.p`
  font-size: 1rem;
`;

const Dashboard: React.FC = () => {
  return (
    <Section>
      <Heading>Welcome Back!</Heading>
      <Paragraph>Here is an overview of your recent activities.</Paragraph>
      <ChatInput />
    </Section>
  );
};

export default Dashboard;