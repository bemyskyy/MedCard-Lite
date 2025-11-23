import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const HomePage = () => {
    const navigate = useNavigate();
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <>
        <Navbar />
            <Container>
                <Box sx={{ mt: 5, textAlign: 'center' }}>
                    <Typography variant="h3" gutterBottom>
                        Добро пожаловать, {username}!
                    </Typography>
                    <Typography variant="h5" color="textSecondary" gutterBottom>
                        Ваша роль: {role}
                    </Typography>
                    
                    <Button 
                        variant="outlined" 
                        color="error" 
                        onClick={handleLogout}
                        sx={{ mt: 3 }}
                    >
                        Выйти
                    </Button>
                </Box>
            </Container>
        </>
    );
};

export default HomePage;