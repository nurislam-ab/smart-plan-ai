// 2. App Structure (src/App.tsx)
import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import styled from 'styled-components';
import ClerkProviderWrapper from './components/ClerkProviderWrapper';

const AppContainer = styled.div`
    display: flex;
    height: 100vh;
    width: 98vw;
`;

const MainContent = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    width: 100%;
`;

const Main = styled.main`
    flex: 1;
    padding: 24px;
    background-color: white;
    margin: 15px;
    border-radius: 10px;
    width: 100%;
    box-sizing: border-box;  // Ensure padding doesn't shrink the element
    overflow: hidden;
`;

const App: React.FC = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <ClerkProviderWrapper>
            <AppContainer>
                <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
                <MainContent>
                    <Header />
                    <Main>
                        <Dashboard />
                    </Main>
                </MainContent>
            </AppContainer>
        </ClerkProviderWrapper>
    );
};

export default App;