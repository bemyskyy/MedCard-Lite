import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';
import dayjs from 'dayjs';
import './HomePage.css';

import FileDownloadIcon from '@mui/icons-material/FileDownload';
import WcIcon from '@mui/icons-material/Wc';
import MaleIcon from '@mui/icons-material/Male';
import FemaleIcon from '@mui/icons-material/Female';

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';

import PersonAddIcon from '@mui/icons-material/PersonAdd';
import DescriptionIcon from '@mui/icons-material/Description';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PieChartIcon from '@mui/icons-material/PieChart';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import TuneIcon from '@mui/icons-material/Tune';

const HomePage = () => {
    const navigate = useNavigate();
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');

    const [doctorStats, setDoctorStats] = useState([]);
    const [diagnosisStats, setDiagnosisStats] = useState([]);
    const [visitHistory, setVisitHistory] = useState([]);

    const [filters, setFilters] = useState({
        gender: '',
        startDate: '',
        endDate: '',
        minAge: '',
        maxAge: ''
    });

    useEffect(() => {
        fetchInitialStats();
    }, []);

    const fetchInitialStats = async () => {
        try {
            const [docsRes, diagRes, historyRes] = await Promise.all([
                api.get('/stats/doctors'),
                api.get('/stats/diagnoses/filtered'),
                api.get('/stats/history/filtered')
            ]);
            setDoctorStats(docsRes.data);
            setDiagnosisStats(diagRes.data);
            setVisitHistory(historyRes.data);
        } catch (error) {
            console.error("Ошибка загрузки статистики", error);
        }
    };

    const applyFilters = async () => {
        try {
            const params = Object.fromEntries(Object.entries(filters).filter(([_, v]) => v !== ''));

            if (params.startDate) params.startDate = `${params.startDate}T00:00:00`;
            if (params.endDate) params.endDate = `${params.endDate}T23:59:59`;

            const [diagRes, historyRes] = await Promise.all([
                api.get('/stats/diagnoses/filtered', { params }),
                api.get('/stats/history/filtered', { params })
            ]);

            setDiagnosisStats(diagRes.data);
            setVisitHistory(historyRes.data);
        } catch (error) {
            console.error("Ошибка фильтрации", error);
        }
    };

    const resetFilters = () => {
        setFilters({ gender: '', startDate: '', endDate: '', minAge: '', maxAge: '' });
        fetchInitialStats();
    };

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const exportToCSV = () => {
        if (!diagnosisStats || diagnosisStats.length === 0) {
            alert("Нет данных для выгрузки");
            return;
        }

        let csvContent = "\uFEFFДиагноз;Количество пациентов\n";

        diagnosisStats.forEach(row => {
            const label = row.label.replace(/;/g, ',');
            csvContent += `${label};${row.value}\n`;
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        const dateStr = new Date().toISOString().split('T')[0];
        link.setAttribute("download", `Статистика_диагнозов_${dateStr}.csv`);

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportHistoryToCSV = () => {
        if (!visitHistory || visitHistory.length === 0) {
            alert("Нет данных для выгрузки");
            return;
        }

        let csvContent = "\uFEFFДата и время;Пациент;Диагноз;Лечащий врач\n";

        visitHistory.forEach(visit => {
            const dateStr = dayjs(visit.visitDate).format('DD.MM.YYYY HH:mm');
            const patient = visit.patientFullName ? visit.patientFullName.replace(/;/g, ',') : '';
            const diagnosis = visit.diagnosis ? visit.diagnosis.replace(/;/g, ',') : '';
            const doctor = visit.doctorName ? visit.doctorName.replace(/;/g, ',') : '';

            csvContent += `${dateStr};${patient};${diagnosis};${doctor}\n`;
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        const dateStr = new Date().toISOString().split('T')[0];
        link.setAttribute("download", `Журнал_обращений_${dateStr}.csv`);

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    return (
        <>
            <Navbar />

            <main className="dashboard-container">
                <header className="dashboard-header">
                    <div>
                        <h1>Добро пожаловать, {role === 'DOCTOR' ? 'Доктор' : ''} {username}!</h1>
                        <p className="dashboard-subtitle">
                            Оперативная сводка по работе клиники на сегодня.
                        </p>
                    </div>

                    <div className="dashboard-actions">
                        <button className="action-btn btn-primary" onClick={() => navigate('/patients')}>
                            <PersonAddIcon fontSize="small" />
                            Управление пациентами
                        </button>
                        {role === 'DOCTOR' && (
                            <button className="action-btn btn-outline" onClick={() => navigate('/profile')}>
                                <DescriptionIcon fontSize="small" />
                                Мой профиль
                            </button>
                        )}
                    </div>
                </header>

                <div className="dashboard-grid">
                    <div className="charts-column">

                        <div className="dashboard-card">
                            <h3 className="card-title">
                                <AssessmentIcon color="primary" />
                                Загруженность врачей
                            </h3>
                            <div className="chart-container" style={{ height: '250px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={doctorStats}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="label" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} allowDecimals={false} />
                                        <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                                        <Bar
                                          dataKey="value"
                                          name="Пациентов"
                                          fill="#3b82f6"
                                          radius={[4, 4, 0, 0]}
                                          isAnimationActive={true}
                                          animationDuration={1500}
                                          animationBegin={200}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="dashboard-card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
                            <div className="filters-header" style={{ marginBottom: '1rem' }}>
                                <h3 className="card-title" style={{ margin: 0 }}>
                                    <TuneIcon color="primary" />
                                    Параметры аналитики
                                </h3>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    Применяется к диагнозам и журналу
                                </span>
                            </div>

                            <div className="filters-grid">
                                <div className="filter-group">
                                    <label>Пол</label>
                                    <div className="gender-toggle-group">
                                        <button
                                            type="button"
                                            className={`gender-toggle-btn ${filters.gender === '' ? 'active' : ''}`}
                                            onClick={() => setFilters({ ...filters, gender: '' })}
                                        >
                                            <WcIcon fontSize="small" /> Все
                                        </button>
                                        <button
                                            type="button"
                                            className={`gender-toggle-btn ${filters.gender === 'MALE' ? 'active' : ''}`}
                                            onClick={() => setFilters({ ...filters, gender: 'MALE' })}
                                        >
                                            <MaleIcon fontSize="small" /> М
                                        </button>
                                        <button
                                            type="button"
                                            className={`gender-toggle-btn ${filters.gender === 'FEMALE' ? 'active' : ''}`}
                                            onClick={() => setFilters({ ...filters, gender: 'FEMALE' })}
                                        >
                                            <FemaleIcon fontSize="small" /> Ж
                                        </button>
                                    </div>
                                </div>
                                <div className="filter-group">
                                    <label>Период с</label>
                                    <input type="date" name="startDate" className="filter-input" value={filters.startDate} onChange={handleFilterChange} />
                                </div>
                                <div className="filter-group">
                                    <label>Период по</label>
                                    <input type="date" name="endDate" className="filter-input" value={filters.endDate} onChange={handleFilterChange} />
                                </div>
                                <div className="filter-group">
                                    <label>Возраст от</label>
                                    <input type="number" name="minAge" min="0" max="150" className="filter-input" placeholder="Напр. 18" value={filters.minAge} onChange={handleFilterChange} />
                                </div>
                                <div className="filter-group">
                                    <label>Возраст до</label>
                                    <input type="number" name="maxAge" min="0" max="150" className="filter-input" placeholder="Напр. 65" value={filters.maxAge} onChange={handleFilterChange} />
                                </div>
                            </div>
                            <div className="filters-actions" style={{ paddingBottom: 0, marginTop: '1rem' }}>
                                <button className="action-btn btn-outline" onClick={resetFilters}>
                                    <RestartAltIcon fontSize="small" /> Сбросить
                                </button>
                                <button className="action-btn btn-primary" onClick={applyFilters}>
                                    <FilterAltIcon fontSize="small" /> Применить
                                </button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                            <div className="dashboard-card" style={{ marginBottom: 0 }}>
                                <div className="filters-header">
                                    <h3 className="card-title" style={{ margin: 0 }}>
                                        <PieChartIcon color="action" />
                                        Топ диагнозов по выбранным параметрам
                                    </h3>
                                    <button
                                        className="action-btn btn-outline csv-btn"
                                        onClick={exportToCSV}
                                    >
                                        <FileDownloadIcon fontSize="small" />
                                        CSV сводка
                                    </button>
                                </div>

                                <div className="chart-container" style={{ height: '300px', marginTop: '1rem' }}>
                                    {diagnosisStats.length > 0 ? (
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
                                                    isAnimationActive={true}
                                                    animationDuration={1200}
                                                    animationBegin={300}
                                                >
                                                    {diagnosisStats.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <Tooltip />
                                                <Legend verticalAlign="bottom" height={36}/>
                                            </PieChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="empty-chart">Нет данных по заданным фильтрам</div>
                                    )}
                                </div>
                            </div>

                            <div className="dashboard-card" style={{ marginBottom: 0 }}>
                               <div className="filters-header">
                                   <h3 className="card-title" style={{ margin: 0 }}>
                                       <DescriptionIcon color="primary" />
                                       Детальный журнал обращений
                                   </h3>
                                   <button
                                       className="action-btn btn-outline csv-btn"
                                       onClick={exportHistoryToCSV}
                                   >
                                       <FileDownloadIcon fontSize="small" />
                                       CSV сводка
                                   </button>
                               </div>
                                <div className="table-wrapper" style={{ overflowX: 'auto', marginTop: '1rem' }}>
                                    <table className="patients-table" style={{ width: '100%', minWidth: '600px' }}>
                                        <thead>
                                            <tr>
                                                <th style={{ textAlign: 'left', padding: '1rem 0.5rem' }}>Дата и время</th>
                                                <th style={{ textAlign: 'left', padding: '1rem 0.5rem' }}>Пациент</th>
                                                <th style={{ textAlign: 'left', padding: '1rem 0.5rem' }}>Диагноз</th>
                                                <th style={{ textAlign: 'left', padding: '1rem 0.5rem' }}>Лечащий врач</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {visitHistory.slice(0, 10).map((visit, index) => (
                                                <tr key={visit.visitId || index} style={{ borderBottom: '1px solid var(--nav-border)' }}>
                                                    <td style={{ padding: '1rem 0.5rem', color: 'var(--text-secondary)' }}>
                                                        {dayjs(visit.visitDate).format('DD.MM.YYYY HH:mm')}
                                                    </td>
                                                    <td style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>
                                                        {visit.patientFullName}
                                                    </td>
                                                    <td style={{ padding: '1rem 0.5rem' }}>
                                                        <span style={{
                                                            backgroundColor: '#fef3c7',
                                                            color: '#d97706',
                                                            padding: '4px 8px',
                                                            borderRadius: '12px',
                                                            fontSize: '0.85rem',
                                                            fontWeight: 600
                                                        }}>
                                                            {visit.diagnosis}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '1rem 0.5rem' }}>
                                                        {visit.doctorName}
                                                    </td>
                                                </tr>
                                            ))}
                                            {visitHistory.length === 0 && (
                                                <tr>
                                                    <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>
                                                        Записи по заданным фильтрам не найдены
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </div>

                    </div>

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
