import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';
import './DoctorsPage.css';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

const DoctorsPage = () => {
    const [doctors, setDoctors] = useState([]);
    const [open, setOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);

    const [formData, setFormData] = useState({
        id: null,
        username: '',
        password: '',
        firstName: '',
        lastName: '',
        specialty: ''
    });

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = () => {
        api.get('/doctors').then(res => setDoctors(res.data));
    };

    const handleOpenCreate = () => {
        setIsEditMode(false);
        setFormData({ id: null, username: '', password: '', firstName: '', lastName: '', specialty: '' });
        setOpen(true);
    };

    const handleOpenEdit = (doctor) => {
        setIsEditMode(true);
        setFormData({ 
            id: doctor.id, 
            firstName: doctor.firstName, 
            lastName: doctor.lastName, 
            specialty: doctor.specialty,
            username: '', 
            password: '' 
        });
        setOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Вы уверены, что хотите удалить этого врача?")) {
            try {
                await api.delete(`/doctors/${id}`);
                fetchDoctors();
            } catch (error) {
                console.error("Ошибка при удалении", error);
            }
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (isEditMode) {
                await api.put(`/doctors/${formData.id}`, {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    specialty: formData.specialty
                });
            } else {
                await api.post('/auth/register', {
                    username: formData.username,
                    password: formData.password,
                    role: 'DOCTOR' 
                });
            }
            setOpen(false);
            fetchDoctors();
        } catch (error) {
            console.error(error);
            alert("Ошибка сохранения. Возможно, логин занят.");
        }
    };

    return (
        <>
            <Navbar />
            
            <div className="doctors-container">
                {/* Заголовок и кнопка */}
                <div className="page-header">
                    <h1>Управление врачами</h1>
                    <button className="action-btn btn-primary" onClick={handleOpenCreate}>
                        <AddIcon fontSize="small" />
                        Добавить врача
                    </button>
                </div>

                {/* Таблица */}
                <div className="table-wrapper">
                    <table className="doctors-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Фамилия</th>
                                <th>Имя</th>
                                <th>Специальность</th>
                                <th style={{textAlign: 'right'}}>Действия</th>
                            </tr>
                        </thead>
                        <tbody>
                            {doctors.map((doc) => (
                                <tr key={doc.id}>
                                    <td>#{doc.id}</td>
                                    <td style={{fontWeight: 500}}>{doc.lastName}</td>
                                    <td>{doc.firstName}</td>
                                    <td>
                                        <span className="badge badge-blue">{doc.specialty}</span>
                                    </td>
                                    <td style={{textAlign: 'right'}}>
                                        <button 
                                            className="action-icon-btn edit-btn" 
                                            onClick={() => handleOpenEdit(doc)}
                                            title="Редактировать"
                                        >
                                            <EditIcon fontSize="small" />
                                        </button>
                                        <button 
                                            className="action-icon-btn delete-btn" 
                                            onClick={() => handleDelete(doc.id)}
                                            title="Уволить"
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {doctors.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{textAlign: 'center', padding: '2rem', color: '#9ca3af'}}>
                                        Список врачей пуст. Добавьте первого сотрудника.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Модальное окно (Overlay) */}
                {open && (
                    <div className="modal-overlay" onClick={() => setOpen(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{isEditMode ? 'Редактирование профиля' : 'Регистрация врача'}</h2>
                            </div>

                            <form onSubmit={handleSave}>
                                {!isEditMode && (
                                    <>
                                        <p className="modal-info-text">
                                            Создайте учетную запись. Врач сам заполнит свои личные данные в кабинете.
                                        </p>
                                        <div className="form-group">
                                            <label>Логин (Username)</label>
                                            <input 
                                                type="text" 
                                                className="custom-input"
                                                required 
                                                value={formData.username}
                                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Пароль</label>
                                            <input 
                                                type="password" 
                                                className="custom-input"
                                                required 
                                                value={formData.password}
                                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                            />
                                        </div>
                                    </>
                                )}

                                {isEditMode && (
                                    <>
                                        <div className="form-group">
                                            <label>Фамилия</label>
                                            <input 
                                                type="text" 
                                                className="custom-input"
                                                required 
                                                value={formData.lastName}
                                                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Имя</label>
                                            <input 
                                                type="text" 
                                                className="custom-input"
                                                required 
                                                value={formData.firstName}
                                                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Специальность</label>
                                            <input 
                                                type="text" 
                                                className="custom-input"
                                                required 
                                                value={formData.specialty}
                                                onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                                            />
                                        </div>
                                    </>
                                )}

                                <div className="modal-actions">
                                    <button 
                                        type="button" 
                                        className="action-btn btn-outline" 
                                        onClick={() => setOpen(false)}
                                    >
                                        Отмена
                                    </button>
                                    <button 
                                        type="submit" 
                                        className="action-btn btn-primary"
                                    >
                                        {isEditMode ? 'Сохранить' : 'Зарегистрировать'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default DoctorsPage;
