import React, { useState, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useNavigate } from 'react-router-dom';
import userService from '../../services/userService';
import './AuthPage.css';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const toast = useRef(null);
    const navigate = useNavigate();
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const response = await userService.login({
                    email: formData.email,
                    password: formData.password
                });
                localStorage.setItem('user', JSON.stringify(response));
                toast.current.show({ severity: 'success', summary: 'Success', detail: 'Login successful', life: 3000 });
                console.log("Login Success:", response);
                // Redirect or store user info
                setTimeout(() => navigate('/'), 1500);
            } else {
                const response = await userService.register(formData);
                toast.current.show({ severity: 'success', summary: 'Success', detail: 'Registration successful', life: 3000 });
                console.log("Register Success:", response);
                setIsLogin(true);
            }
        } catch (error) {
            toast.current.show({ 
                severity: 'error', 
                summary: 'Error', 
                detail: error.response?.data?.message || 'Authentication failed', 
                life: 3000 
            });
            console.error("Auth Error:", error);
        }
    };

    return (
        <div className="auth-container">
            <Toast ref={toast} />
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
