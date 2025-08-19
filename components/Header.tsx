import React, { useState } from 'react';
import type { Page } from '../types';
import { MenuIcon, XIcon } from './IconComponents';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavLink: React.FC<{
  page: Page;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  children: React.ReactNode;
  isMobile?: boolean;
  closeMenu?: () => void;
}> = ({ page, currentPage, setCurrentPage, children, isMobile = false, closeMenu }) => {
  const isActive = currentPage === page;
  
  const handleClick = () => {
    setCurrentPage(page);
    if (closeMenu) {
      closeMenu();
    }
  };

  const baseClasses = "font-medium transition-all duration-300";
  const desktopClasses = `px-4 py-2 rounded-md text-sm ${isActive ? 'bg-accent text-background font-bold' : 'text-text-primary hover:bg-white/10'}`;
  const mobileClasses = `block w-full text-center px-4 py-3 text-lg rounded-md ${isActive ? 'bg-accent text-background font-bold' : 'text-text-primary hover:bg-white/10'}`;

  return (
    <button
      onClick={handleClick}
      className={`${baseClasses} ${isMobile ? mobileClasses : desktopClasses}`}
    >
      {children}
    </button>
  );
};

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems: { page: Page; label: string }[] = [
      { page: 'Home', label: 'Home' },
      { page: 'Services', label: 'Services' },
      { page: 'About', label: 'About Us' },
      { page: 'Resources', label: 'Resources' },
      { page: 'Contact', label: 'Contact' },
  ];

  return (
    <header className="bg-background/80 backdrop-blur-lg shadow-lg sticky top-0 z-50 transition-colors duration-300">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-text-primary">
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('Home'); }}>DigitalHub</a>
            </div>
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-2">
                {navItems.map(item => (
                    <NavLink key={item.page} page={item.page} currentPage={currentPage} setCurrentPage={setCurrentPage}>
                        {item.label}
                    </NavLink>
                ))}
            </div>
            {/* Mobile Menu Button */}
            <div className="md:hidden">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-text-primary focus:outline-none">
                    {isMenuOpen ? <XIcon /> : <MenuIcon />}
                </button>
            </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
            <div className="md:hidden mt-4 animate-fade-in-up">
                <div className="flex flex-col space-y-2">
                    {navItems.map(item => (
                        <NavLink 
                            key={item.page} 
                            page={item.page} 
                            currentPage={currentPage} 
                            setCurrentPage={setCurrentPage}
                            isMobile={true}
                            closeMenu={() => setIsMenuOpen(false)}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>
            </div>
        )}
      </nav>
    </header>
  );
};