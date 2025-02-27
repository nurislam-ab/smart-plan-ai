// 3. Header Component (src/components/Header.tsx)
import { SignInButton, UserButton } from '@clerk/clerk-react';
import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
    background-color: rgb(33, 33, 33);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    padding: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 15px;
    border-radius: 0 0 10px 10px;
    box-sizing: border-box;
    width: 100%;
`;

const Title = styled.h1`
    font-size: 1.25rem;
    font-weight: bold;
`;

const Header: React.FC = () => {
    return (
        <HeaderContainer>
            <Title>Dashboard</Title>
            {/* <UserButton afterSignOutUrl='/'/>
            <SignInButton /> */}
        </HeaderContainer>
    );
};

export default Header;