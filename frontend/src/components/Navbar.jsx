import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');
    const username = localStorage.getItem('username');

    const roleNames = {
        ADMIN: 'Администратор',
        DOCTOR: 'Врач',
        USER: 'Пользователь'
    };

    const handleLogout = () => {
        if (window.confirm('Вы действительно хотите выйти?')) {
            localStorage.clear();
            navigate('/login');
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand" onClick={() => navigate('/')}>
                    MedCard
                </div>

                <div className="navbar-links">
                    <button className="nav-link" onClick={() => navigate('/')}>
                        Главная
                    </button>
                    
                    {role === 'ADMIN' && (
                        <button className="nav-link" onClick={() => navigate('/doctors')}>
                            Врачи
                        </button>
                    )}

                    {role === 'DOCTOR' && (
                        <>
                            <button className="nav-link" onClick={() => navigate('/patients')}>
                                Пациенты
                            </button>
                            <button className="nav-link" onClick={() => navigate('/profile')}>
                                Мой профиль
                            </button>
                        </>
                    )}
                </div>

                <div className="navbar-user">
                    <div className="user-info">
                        <span className="user-name">{username}</span>
                        <span className="user-role">{roleNames[role] || role}</span>
                    </div>
                    
                    <button className="logout-btn" onClick={handleLogout}>
                        Выход
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
