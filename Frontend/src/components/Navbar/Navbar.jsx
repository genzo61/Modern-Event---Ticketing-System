import React from 'react';
import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <nav className="navbar-glass sticky-nav">
            <div className="navbar-logo" onClick={() => navigate('/')}>
                <div className="logo-icon">
                    <i className="pi pi-ticket"></i>
                </div>
                <span className="logo-text accent-font">
                    Event<span className="logo-highlight">Sphere</span>
                </span>
            </div>

            <div className="navbar-links">
                <span className="nav-link" onClick={() => navigate('/events')}>Events</span>
                <span className="nav-link" onClick={() => navigate('/events')}>Categories</span>
                <Button 
                    label="Login" 
                    icon="pi pi-user" 
                    className="p-button-sm p-button-outlined login-btn"
                    onClick={() => navigate('/login')}
                />
            </div>
        </nav>
    );
};

export default Navbar;
