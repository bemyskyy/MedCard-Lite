import React, { useEffect, useState } from 'react';
import { 
    Container, Typography, Box, Grid, Paper, Button, Divider, List, ListItem, ListItemText 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';

import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
    PieChart, Pie, Cell 
} from 'recharts';

import PersonAddIcon from '@mui/icons-material/PersonAdd';
import DescriptionIcon from '@mui/icons-material/Description';

const HomePage = () => {
    const navigate = useNavigate();
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');

    // Состояние для статистики
    const [doctorStats, setDoctorStats] = useState([]);
    const [diagnosisStats, setDiagnosisStats] = useState([]);

    useEffect(() => {
        // Грузим статистику сразу при входе
        const fetchStats = async () => {
            try {
                const [docsRes, diagRes] = await Promise.all([
                    api.get('/stats/doctors'),
                    api.get('/stats/diagnoses')
                ]);
                setDoctorStats(docsRes.data);
                setDiagnosisStats(diagRes.data);
            } catch (error) {
                console.error("Ошибка загрузки статистики", error);
            }
        };
        fetchStats();
    }, []);

    // Цвета для круговой диаграммы
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

    return (
        <>
            <Navbar />
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                {/* 1. Приветствие и Быстрые действия */}
                <Box mb={4}>
                    <Typography variant="h4" gutterBottom>
                        Добро пожаловать, {role === 'DOCTOR' ? 'Доктор' : ''} {username}!
                    </Typography>
                    <Typography variant="body1" color="textSecondary" paragraph>
                        Вот сводка по работе клиники на сегодняшний день.
                    </Typography>

                    <Grid container spacing={2}>
                        <Grid item>
                            <Button 
                                variant="contained" 
                                startIcon={<PersonAddIcon />}
                                onClick={() => navigate('/patients')}
                            >
                                Управление пациентами
                            </Button>
                        </Grid>
                        {role === 'DOCTOR' && (
                            <Grid item>
                                <Button 
                                    variant="outlined" 
                                    startIcon={<DescriptionIcon />}
                                    onClick={() => navigate('/profile')}
                                >
                                    Мой профиль
                                </Button>
                            </Grid>
                        )}
                    </Grid>
                </Box>

                <Grid container spacing={3}>
                    {/* 2. Левая колонка - ГРАФИКИ (Занимает 8 частей ширины) */}
                    <Grid item xs={12} md={8}>
                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', mb: 3 }}>
                            <Typography variant="h6" gutterBottom color="primary">
                                Загруженность врачей (Приемы)
                            </Typography>
                            <Box sx={{ height: 300, width: '100%' }}>
                                <ResponsiveContainer>
                                    <BarChart data={doctorStats}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="label" />
                                        <YAxis allowDecimals={false} />
                                        <Tooltip />
                                        <Bar dataKey="value" name="Пациентов" fill="#1976d2" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </Box>
                        </Paper>

                        <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                            <Typography variant="h6" gutterBottom color="primary">
                                Статистика диагнозов
                            </Typography>
                            <Box sx={{ height: 300, width: '100%' }}>
                                <ResponsiveContainer>
                                    <PieChart>
                                        <Pie
                                            data={diagnosisStats}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                            outerRadius={100}
                                            fill="#8884d8"
                                            dataKey="value"
                                            nameKey="label"
                                        >
                                            {diagnosisStats.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* 3. Правая колонка - ИНФОРМАЦИЯ/НОВОСТИ (Занимает 4 части ширины) */}
                    <Grid item xs={12} md={4}>
                        <Paper sx={{ p: 2, height: '100%' }}>
                            <Typography variant="h6" gutterBottom>
                                Новости клиники
                            </Typography>
                            <Divider />
                            <List>
                                <ListItem>
                                    <ListItemText 
                                        primary="Обновление системы" 
                                        secondary="Добавлена возможность скачивания PDF выписок." 
                                    />
                                </ListItem>
                                <Divider component="li" />
                                <ListItem>
                                    <ListItemText 
                                        primary="Собрание врачей" 
                                        secondary="В пятницу в 14:00 в конференц-зале." 
                                    />
                                </ListItem>
                                <Divider component="li" />
                                <ListItem>
                                    <ListItemText 
                                        primary="Новые протоколы" 
                                        secondary="Обновлены протоколы лечения ОРВИ." 
                                    />
                                </ListItem>
                            </List>
                            
                            <Box mt={4} p={2} bgcolor="#f5f5f5" borderRadius={2}>
                                <Typography variant="subtitle2" color="error">
                                    Важно!
                                </Typography>
                                <Typography variant="body2">
                                    Не забывайте заполнять поле "Полис ОМС" при регистрации новых пациентов.
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </>
    );
};

export default HomePage;
