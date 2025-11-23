import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');
    const username = localStorage.getItem('username');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => navigate('/')}>
                    MedCard System
                </Typography>

                <Box sx={{ mr: 2 }}>
                    <Button color="inherit" onClick={() => navigate('/')}>Главная</Button>
                    <Button color="inherit" onClick={() => navigate('/patients')}>Пациенты</Button>
                    
                    {role === 'ADMIN' && (
                        <Button color="inherit" onClick={() => navigate('/doctors')}>
                            Врачи
                        </Button>
                    )}

                    {role === 'DOCTOR' && (
                        <Button color="inherit" onClick={() => navigate('/profile')}>
                            Мой профиль
                        </Button>
                    )}
                </Box>

                <Typography variant="subtitle1" sx={{ mr: 2 }}>
                    {username} ({role})
                </Typography>
                
                <Button color="error" variant="contained" size="small" onClick={handleLogout}>
                    Выход
                </Button>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;