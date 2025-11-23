import React, { useEffect, useState } from 'react';
import { Container, TextField, Button, Box, Typography, Paper, Avatar } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';

const ProfilePage = () => {
    const [doctor, setDoctor] = useState({
        firstName: '',
        lastName: '',
        specialty: ''
    });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await api.get('/doctors/profile');
            setDoctor(response.data);
        } catch (error) {
            console.error("Ошибка загрузки профиля", error);
        }
    };

    const handleSave = async () => {
        try {
            await api.put('/doctors/profile', doctor);
            setIsEditing(false);
            alert("Профиль обновлен!");
        } catch (error) {
            console.error("Ошибка сохранения", error);
        }
    };

    return (
        <>
            <Navbar />
            <Container maxWidth="sm" sx={{ mt: 8 }}>
                <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Avatar sx={{ m: 1, bgcolor: 'secondary.main', width: 60, height: 60 }}>
                        <PersonIcon fontSize="large" />
                    </Avatar>
                    <Typography component="h1" variant="h5" mb={3}>
                        Личный кабинет врача
                    </Typography>

                    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            label="Фамилия"
                            fullWidth
                            disabled={!isEditing} // Если не редактируем - поле заблокировано
                            value={doctor.lastName}
                            onChange={(e) => setDoctor({ ...doctor, lastName: e.target.value })}
                        />
                        <TextField
                            label="Имя"
                            fullWidth
                            disabled={!isEditing}
                            value={doctor.firstName}
                            onChange={(e) => setDoctor({ ...doctor, firstName: e.target.value })}
                        />
                        <TextField
                            label="Специальность"
                            fullWidth
                            disabled={!isEditing}
                            value={doctor.specialty}
                            onChange={(e) => setDoctor({ ...doctor, specialty: e.target.value })}
                        />

                        {isEditing ? (
                            <Box display="flex" gap={2} mt={2}>
                                <Button variant="contained" fullWidth onClick={handleSave}>
                                    Сохранить
                                </Button>
                                <Button variant="outlined" fullWidth onClick={() => { setIsEditing(false); fetchProfile(); }}>
                                    Отмена
                                </Button>
                            </Box>
                        ) : (
                            <Button 
                                variant="contained" 
                                fullWidth 
                                sx={{ mt: 2 }} 
                                onClick={() => setIsEditing(true)}
                            >
                                Редактировать профиль
                            </Button>
                        )}
                    </Box>
                </Paper>
            </Container>
        </>
    );
};

export default ProfilePage;
