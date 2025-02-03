// 2. App Structure (src/App.tsx)
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import styled from 'styled-components';
import ClerkProviderWrapper from './components/ClerkProviderWrapper';
import Dashboard from './pages/Dashboard';
import Calendar  from './pages/Calendar';
import Settings from './pages/Settings';
import History from './pages/History';
import Favourites from './pages/Favourites';
import Help from './pages/Help';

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
                <Router>
                    <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
                    <MainContent>
                        <Header />
                        <Main>
                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/calendar" element={<Calendar />} />
                                <Route path="/history" element={<History/>} />
                                <Route path="/favourites" element={<Favourites/>} />
                                <Route path="/settings" element={<Settings />} />
                                <Route path="/help" element={<Help />} />
                            </Routes>
                        </Main>
                    </MainContent>
                </Router>
            </AppContainer>
        </ClerkProviderWrapper>
    );
};

export default App;