// 2. App Structure (src/App.tsx)
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import styled from 'styled-components';
// import ClerkProviderWrapper from './components/ClerkProviderWrapper';
import Dashboard from './pages/Dashboard';
import Calendar  from './pages/Calendar';
import Settings from './pages/Settings';
import History from './pages/History';
import Favourites from './pages/Favourites';
import Help from './pages/Help';
import { HeroUIProvider } from '@heroui/react';

const AppContainer = styled.div`
    // display: flex;
    // height: 100vh;
    // width: 98vw;
`;

const MainContent = styled.div<{ isOpen: boolean}>`
    display: flex;
    flex-direction: column;
    flex: 1;
    width: ${({ isOpen }) => (isOpen ? 'calc(100% - 250px)' : 'calc(100% - 60px)')};
    margin-left: ${({ isOpen }) => (isOpen ? '250px' : '60px')};
    transition: width 0.3s ease-in-out;
    // width: 100%;
`;

// const Main = styled.main`
//     flex: 1;
//     border-radius: 10px;
//     width: 100%;
//     box-sizing: border-box;  // Ensure padding doesn't shrink the element
//     color:#f2f6fa;
//     align-content: center;

//     // overflow: hidden;
//     // padding: 24px;
//     // background-color: white;
//     // margin: 15px;
// `;

const App: React.FC = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        // <ClerkProviderWrapper>
        <HeroUIProvider>
            <AppContainer className="dark text-foreground bg-background">
                <Router>
                    <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
                    <MainContent isOpen={isSidebarOpen}>
                        {/* <Header /> */}
                        {/* <Main> */}
                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/calendar" element={<Calendar />} />
                                <Route path="/history" element={<History/>} />
                                <Route path="/favourites" element={<Favourites/>} />
                                <Route path="/settings" element={<Settings />} />
                                <Route path="/help" element={<Help />} />
                            </Routes>
                        {/* </Main> */}
                    </MainContent>
                </Router>
            </AppContainer>
            </HeroUIProvider>
        // </ClerkProviderWrapper>
    );
};

export default App;