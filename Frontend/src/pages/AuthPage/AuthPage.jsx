import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import './AuthPage.css';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Backend integration will follow
        console.log("Submitting:", formData);
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass-card">
                <div className="auth-header">
                    <h2 className="auth-title">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                    <p className="auth-subtitle">
                        {isLogin ? 'Enter your details to access your account' : 'Join EventSphere and start your journey'}
                    </p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="form-row">
                            <div className="form-group">
                                <label>First Name</label>
                                <InputText name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="John" />
                            </div>
                            <div className="form-group">
                                <label>Last Name</label>
                                <InputText name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Doe" />
                            </div>
                        </div>
                    )}

                    <div className="form-group">
                        <label>Email Address</label>
                        <InputText name="email" value={formData.email} onChange={handleInputChange} placeholder="name@example.com" />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <Password 
                            name="password" 
                            value={formData.password} 
                            onChange={handleInputChange} 
                            toggleMask 
                            feedback={!isLogin}
                            placeholder="••••••••"
                        />
                    </div>

                    <Button 
                        label={isLogin ? 'Login' : 'Register'} 
                        className="p-button-primary w-full mt-4" 
                        type="submit"
                    />

                    <div className="auth-toggle">
                        <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
                        <button 
                            type="button" 
                            className="toggle-link" 
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? 'Sign Up' : 'Login'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AuthPage;
