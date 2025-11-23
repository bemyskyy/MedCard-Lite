import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';
import './HomePage.css'; // Подключаем стили

// Графики
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, Legend 
} from 'recharts';

// Иконки
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import DescriptionIcon from '@mui/icons-material/Description';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PieChartIcon from '@mui/icons-material/PieChart';

const HomePage = () => {
    const navigate = useNavigate();
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');

    const [doctorStats, setDoctorStats] = useState([]);
    const [diagnosisStats, setDiagnosisStats] = useState([]);

    useEffect(() => {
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

    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    return (
        <>
            <Navbar />
            
            <main className="dashboard-container">
                {/* 1. Заголовок и Кнопки */}
                <header className="dashboard-header">
                    <div>
                        <h1>Добро пожаловать, {role === 'DOCTOR' ? 'Доктор' : ''} {username}!</h1>
                        <p className="dashboard-subtitle">
                            Оперативная сводка по работе клиники на сегодня.
                        </p>
                    </div>

                    <div className="dashboard-actions">
                        <button 
                            className="action-btn btn-primary"
                            onClick={() => navigate('/patients')}
                        >
                            <PersonAddIcon fontSize="small" />
                            Управление пациентами
                        </button>

                        {role === 'DOCTOR' && (
                            <button 
                                className="action-btn btn-outline"
                                onClick={() => navigate('/profile')}
                            >
                                <DescriptionIcon fontSize="small" />
                                Мой профиль
                            </button>
                        )}
                    </div>
                </header>

                <div className="dashboard-grid">
                    {/* 2. Левая колонка - Графики */}
                    <div className="charts-column">
                        <div className="dashboard-card">
                            <h3 className="card-title">
                                <AssessmentIcon color="primary" />
                                Загруженность врачей
                            </h3>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={doctorStats}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="label" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} allowDecimals={false} />
                                        <Tooltip 
                                            cursor={{fill: '#f3f4f6'}}
                                            contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                                        />
                                        <Bar dataKey="value" name="Пациентов" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="dashboard-card">
                            <h3 className="card-title">
                                <PieChartIcon color="action" />
                                Топ диагнозов
                            </h3>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={diagnosisStats}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                            nameKey="label"
                                        >
                                            {diagnosisStats.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend verticalAlign="bottom" height={36}/>
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* 3. Правая колонка - Новости */}
                    <aside className="news-column">
                        <div className="dashboard-card">
                            <h3 className="card-title">Новости клиники</h3>
                            <ul className="news-list">
                                <li className="news-item">
                                    <span className="news-title">Обновление системы v2.0</span>
                                    <span className="news-desc">Добавлена возможность скачивания PDF выписок и новый дизайн.</span>
                                </li>
                                <li className="news-item">
                                    <span className="news-title">Собрание персонала</span>
                                    <span className="news-desc">В пятницу в 14:00, конференц-зал №2.</span>
                                </li>
                                <li className="news-item">
                                    <span className="news-title">Новые протоколы</span>
                                    <span className="news-desc">Обновлены рекомендации Минздрава по лечению ОРВИ.</span>
                                </li>
                            </ul>

                            <div className="alert-box">
                                <span className="alert-title">⚠️ Важное напоминание</span>
                                <span className="alert-text">
                                    При регистрации новых пациентов обязательно проверяйте срок действия полиса ОМС.
                                </span>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </>
    );
};

export default HomePage;
