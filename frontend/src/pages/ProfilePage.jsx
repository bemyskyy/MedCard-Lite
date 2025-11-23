import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import './ProfilePage.css';

// Иконки
import PersonIcon from '@mui/icons-material/Person';
import WorkIcon from '@mui/icons-material/Work';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

const ProfilePage = () => {
    const [doctor, setDoctor] = useState({
        firstName: '',
        lastName: '',
        specialty: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    // Для красоты: сохраняем первую букву имени и фамилии
    const initials = `${doctor.firstName.charAt(0)}${doctor.lastName.charAt(0)}`;

    useEffect(() => {
        fetchProfile();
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
            alert("Профиль успешно обновлен!");
        } catch (error) {
            console.error("Ошибка сохранения", error);
        }
    };

    return (
        <>
            <Navbar />
            <div className="profile-container">
                <div className="profile-grid">
                    
                    {/* ЛЕВАЯ КОЛОНКА: КАРТОЧКА ВРАЧА */}
                    <div className="profile-card">
                        <div className="profile-banner"></div>
                        
                        <div className="profile-avatar-section">
                            <div className="profile-avatar">
                                <div className="avatar-placeholder">
                                    {initials}
                                </div>
                            </div>
                            
                            <h2 className="profile-name">
                                {doctor.lastName} {doctor.firstName}
                            </h2>
                            <div className="profile-role">
                                <MedicalServicesIcon fontSize="small" />
                                {doctor.specialty || "Не указано"}
                            </div>

                            <div className="profile-badges">
                                <span className="badge badge-blue">Врач</span>
                                <span className="badge badge-green">На смене</span>
                            </div>
                        </div>

                        <div className="profile-details">
                            <div className="detail-item">
                                <span className="detail-label">Кабинет</span>
                                <span className="detail-value">№ 305 (Главный корпус)</span>
                            </div>

                            <div className="detail-item">
                                <span className="detail-label">График работы</span>
                                <div className="schedule-chips">
                                    <span className="schedule-chip">Пн</span>
                                    <span className="schedule-chip">Ср</span>
                                    <span className="schedule-chip">Пт</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ПРАВАЯ КОЛОНКА: ФОРМА */}
                    <div className="profile-form-card">
                        <div className="form-header">
                            <WorkIcon color="primary" />
                            <h2>Личные данные</h2>
                        </div>

                        <form>
                            <div className="form-grid">
                                <div className="input-wrapper">
                                    <label>Фамилия</label>
                                    <input
                                        type="text"
                                        className="custom-input"
                                        disabled={!isEditing}
                                        value={doctor.lastName}
                                        onChange={(e) => setDoctor({ ...doctor, lastName: e.target.value })}
                                    />
                                </div>

                                <div className="input-wrapper">
                                    <label>Имя</label>
                                    <input
                                        type="text"
                                        className="custom-input"
                                        disabled={!isEditing}
                                        value={doctor.firstName}
                                        onChange={(e) => setDoctor({ ...doctor, firstName: e.target.value })}
                                    />
                                </div>

                                <div className="input-wrapper form-full-width">
                                    <label>Специальность</label>
                                    <input
                                        type="text"
                                        className="custom-input"
                                        disabled={!isEditing}
                                        value={doctor.specialty}
                                        onChange={(e) => setDoctor({ ...doctor, specialty: e.target.value })}
                                        placeholder="Например: Хирург"
                                    />
                                    {isEditing && (
                                        <div className="input-helper">Укажите вашу основную специализацию.</div>
                                    )}
                                </div>
                            </div>

                            <div className="form-actions">
                                {isEditing ? (
                                    <>
                                        <button 
                                            type="button"
                                            className="action-btn btn-outline"
                                            onClick={() => { setIsEditing(false); fetchProfile(); }}
                                        >
                                            <CancelIcon fontSize="small" /> Отмена
                                        </button>
                                        <button 
                                            type="button"
                                            className="action-btn btn-primary"
                                            onClick={handleSave}
                                        >
                                            <SaveIcon fontSize="small" /> Сохранить
                                        </button>
                                    </>
                                ) : (
                                    <button 
                                        type="button"
                                        className="action-btn btn-primary"
                                        onClick={() => setIsEditing(true)}
                                    >
                                        <EditIcon fontSize="small" /> Редактировать
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </>
    );
};

export default ProfilePage;
