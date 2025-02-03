// 3. Sidebar Component (src/components/Sidebar.tsx)
import React from 'react';
import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

import { BsHeart, BsClockHistory, BsCalendarDate, BsChevronRight, BsChevronLeft, BsInfoCircle, BsHouseDoor, BsWrenchAdjustableCircle } from "react-icons/bs";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const fadeOut = keyframes`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-100%);
  }
`;

const SidebarContainer = styled.aside<{ $isOpen: boolean }>`
    width: ${({ $isOpen }) => ($isOpen ? '256px' : '64px')};
    background-color: #6A0DAD;
    color: white;
    display: flex;
    flex-direction: column;
    padding: 16px;
    // overflow: hidden;
    transition: width 0.3s ease;
    border-radius: 0 30px 30px 0;
`;

const SidebarTitle = styled.h2<{ $isOpen: boolean }>`
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 24px;
    display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
`;

const NavMenu = styled.nav`
  display: flex;
  flex-direction: column;
  // align-items:center;
  align-content: center;
  justify-content: center;
  height: 100%;
`
const Divider = styled.div`
  background-color: #C77DFF;
  padding: 1.5px;
  margin-top: 5px;
  margin-bottom: 15px;
  border-radius: 15px;
`

const NavItem = styled.a<{ $isOpen: boolean }>`
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    padding: 15px 0;
    color: white;
    text-decoration: none;
    font-size: 16px;
    // border: 1px solid;
    padding-left: ${({ $isOpen }) => ($isOpen ? '0' : '15px')};
    span {
        margin-left: 12px;
        display: ${({ $isOpen }) => ($isOpen ? 'inline' : 'none')};
    }

    &:hover {
        color: #9ca3af;
    }
`;

const IconWrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
`;

const ToggleButton = styled.button<{ $isOpen: boolean }>`
    margin-left: ${({ $isOpen }) => ($isOpen ? '280px' : '80px')};
    margin-top: 50px;
    position: absolute;
    background-color: black;
    color: white;
    border: none;
    padding: 8px 0;
    cursor: pointer;
    z-index: 1000;
    text-align: center;
    align-self: center;
    width: 36px;
    border-radius: 50%;
    &:hover {
        background-color: purple;
    }
`;

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
    return (
        <SidebarContainer $isOpen={isOpen}>
            <ToggleButton $isOpen={isOpen} onClick={toggleSidebar}>
                {
                isOpen ?  
                  <IconWrapper>
                    <BsChevronLeft size={20} />
                  </IconWrapper> : 
                  <IconWrapper>
                    <BsChevronRight size={20} />
                  </IconWrapper>
                }
            </ToggleButton>
            <NavMenu>
                <NavItem $isOpen={isOpen} >
                    <IconWrapper>
                        <BsHouseDoor size={24} />
                    </IconWrapper>
                    <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
                </NavItem>

                <NavItem $isOpen={isOpen} href="#">
                    <IconWrapper>
                        <BsCalendarDate size={24} />
                    </IconWrapper>
                    <Link to="/calendar" style={{ color: 'white', textDecoration: 'none' }}>Calendar</Link>
                </NavItem>
                
                <NavItem $isOpen={isOpen} href="#">
                    <IconWrapper>
                        <BsClockHistory size={24} />
                    </IconWrapper>
                    <Link to="/history" style={{ color: 'white', textDecoration: 'none' }}>History</Link>
                </NavItem>

                <NavItem $isOpen={isOpen} href="#">
                    <IconWrapper>
                        <BsHeart size={24} />
                    </IconWrapper>
                    <Link to="/favourites" style={{ color: 'white', textDecoration: 'none' }}>Favourites</Link>
                </NavItem>

                <Divider />

                <NavItem $isOpen={isOpen} href="#">
                    <IconWrapper>
                        <BsWrenchAdjustableCircle size={24} />
                    </IconWrapper>
                    <Link to="/settings" style={{ color: 'white', textDecoration: 'none' }}>Settings</Link>
                </NavItem>

                <NavItem $isOpen={isOpen} href="#">
                    <IconWrapper>
                        <BsInfoCircle size={24} />
                    </IconWrapper>
                    <Link to="/help" style={{ color: 'white', textDecoration: 'none' }}>Help</Link>
                </NavItem>
            </NavMenu>
        </SidebarContainer>
    );
};

export default Sidebar;