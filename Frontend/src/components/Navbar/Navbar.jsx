import React from 'react';
import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/');
    };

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
                
                {user ? (
                    <div className="auth-buttons">
                        <span className="user-welcome">Hi, {user.firstName}</span>
                        <button className="nav-btn login-btn-premium" onClick={handleLogout}>
                            <i className="pi pi-sign-out mr-2"></i>
                            <span>Logout</span>
                        </button>
                    </div>
                ) : (
                    <div className="auth-buttons">
                        <button className="nav-btn login-btn-premium" onClick={() => navigate('/login')}>
                            <i className="pi pi-user mr-2"></i>
                            <span>Sign In</span>
                        </button>
                        <button className="nav-btn register-btn-solid" onClick={() => navigate('/login')}>
                            <span>Get Started</span>
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
