import { Route, Routes } from "react-router-dom";
import React, { useState } from 'react';
import styled from 'styled-components';

import IndexPage from "@/pages/index";

import Sidebar from './components/sidebar';
import ResultsPage from "./pages/results";

const MainContent = styled.div<{ isOpen: boolean}>`
    display: flex;
    flex-direction: column;
    width: ${({ isOpen }) => (isOpen ? 'calc(100% - 250px)' : 'calc(100% - 60px)')};
    margin-left: ${({ isOpen }) => (isOpen ? '250px' : '60px')};
    transition: width 0.3s ease-in-out;
`;

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <MainContent isOpen={isSidebarOpen}>
        <Routes>
          <Route element={<IndexPage />} path="/" />
          <Route element={<ResultsPage />} path="/results" />
        </Routes>
      </MainContent>
    </>
    
  );
}

export default App;
