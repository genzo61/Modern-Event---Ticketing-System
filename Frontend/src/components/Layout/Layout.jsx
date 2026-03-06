import React from 'react';
import Navbar from '../Navbar/Navbar';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout-wrapper">
            <Navbar />
            <main className="main-content">
                {children}
            </main>
            <footer className="footer-glass glass-card">
                <p>&copy; 2026 EventSphere. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
