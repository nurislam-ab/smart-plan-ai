// 5. Dashboard Page (src/pages/Dashboard.tsx)
import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
    margin-bottom: 24px;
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
            
        </Section>
    );
};

export default Dashboard;