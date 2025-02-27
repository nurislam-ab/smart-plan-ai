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
    transition: width 0.3s ease;
    border-radius: 0 30px 30px 0;
    height: 100vh;
    z-index:1000;
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    // position:fixed;
    // overflow: hidden;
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

const NavItem = styled.div<{ $isOpen: boolean }>`
    margin-bottom: 10px;
    padding: 15px 0;
    color: white;
    text-decoration: none;
    font-size: 16px;
    // border: 1px solid;
    

    &:hover {
        color: #9ca3af;
    }
    
    a {
        display: flex;
        gap: 15px;
        align-items: center;
        // padding-left: ${({ $isOpen }) => ($isOpen ? '0' : '15px')};

        span {
            // margin-left: 12px;
            display: ${({ $isOpen }) => ($isOpen ? 'inline' : 'none')};
        }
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
                    <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
                        <IconWrapper>
                            <BsHouseDoor size={24} />
                        </IconWrapper>
                       <span>Home</span>
                    </Link>
                </NavItem>

                <NavItem $isOpen={isOpen}>
                    <Link to="/calendar" style={{ color: 'white', textDecoration: 'none' }}>
                        <IconWrapper>
                            <BsCalendarDate size={24} />
                        </IconWrapper>
                        <span>Calendar</span>
                    </Link>
                </NavItem>
                
                <NavItem $isOpen={isOpen}>
                    <Link to="/history" style={{ color: 'white', textDecoration: 'none' }}>
                        <IconWrapper>
                            <BsClockHistory size={24} />
                        </IconWrapper>
                        <span>History</span>
                    </Link>
                </NavItem>

                <NavItem $isOpen={isOpen}>
                    <Link to="/favourites" style={{ color: 'white', textDecoration: 'none' }}>
                        <IconWrapper>
                            <BsHeart size={24} />
                        </IconWrapper>
                        <span>Favourites</span>
                    </Link>
                </NavItem>

                <Divider />

                <NavItem $isOpen={isOpen}>
                    <Link to="/settings" style={{ color: 'white', textDecoration: 'none' }}>
                        <IconWrapper>
                            <BsWrenchAdjustableCircle size={24} />
                        </IconWrapper>
                        <span>Settings</span>
                    </Link>
                </NavItem>

                <NavItem $isOpen={isOpen}>
                    <Link to="/help" style={{ color: 'white', textDecoration: 'none' }}>
                        <IconWrapper>
                            <BsInfoCircle size={24} />
                        </IconWrapper>
                        <span>Help</span>
                    </Link>
                </NavItem>
            </NavMenu>
        </SidebarContainer>
    );
};

export default Sidebar;