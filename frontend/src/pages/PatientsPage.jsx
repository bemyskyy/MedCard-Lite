import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import dayjs from 'dayjs';
import './PatientsPage.css';

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale } from  "react-datepicker";
import ru from 'date-fns/locale/ru';

import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

registerLocale('ru', ru);

const PatientsPage = () => {
    const [patients, setPatients] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    
    const [page, setPage] = useState(0); 
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});

    const [newPatient, setNewPatient] = useState({
        firstName: '',
        lastName: '',
        middleName: '',
        gender: 'MALE',
        birthDate: null,
        policyNumber: ''
    });

    const fetchPatients = async () => {
        try {
            const params = {
                page: page,
                size: rowsPerPage,
            };
            if (searchQuery) {
                params.query = searchQuery;
            }

            const response = await api.get('/patients', { params });

            setPatients(response.data.content);
            setTotalElements(response.data.totalElements);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            console.error("Ошибка загрузки пациентов", error);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchPatients();
        }, 500);
        return () => clearTimeout(delayDebounceFn);
        // eslint-disable-next-line
    }, [searchQuery, page, rowsPerPage]);

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        setPage(0);
    };

    const validateForm = () => {
        let tempErrors = {};
        let isValid = true;

        if (!newPatient.lastName.trim()) {
            tempErrors.lastName = "Фамилия обязательна";
            isValid = false;
        } else if (/\d/.test(newPatient.lastName)) {
            tempErrors.lastName = "Фамилия не должна содержать цифры";
            isValid = false;
        }

        if (!newPatient.firstName.trim()) {
            tempErrors.firstName = "Имя обязательно";
            isValid = false;
        } else if (/\d/.test(newPatient.firstName)) {
            tempErrors.firstName = "Имя не должно содержать цифры";
            isValid = false;
        }

        if (!newPatient.gender) {
            tempErrors.gender = "Укажите пол";
            isValid = false;
        }

        if (!newPatient.birthDate) {
            tempErrors.birthDate = "Дата рождения обязательна";
            isValid = false;
        } else if (newPatient.birthDate > new Date()) {
            tempErrors.birthDate = "Дата рождения не может быть в будущем";
            isValid = false;
        }

        if (!newPatient.policyNumber.trim()) {
            tempErrors.policyNumber = "Полис обязателен";
            isValid = false;
        } else if (!/^\d{16}$/.test(newPatient.policyNumber)) {
            tempErrors.policyNumber = "Полис ОМС должен состоять ровно из 16 цифр";
            isValid = false;
        }

        setErrors(tempErrors);
        return isValid;
    };

    const handleCreate = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const formattedDate = dayjs(newPatient.birthDate).format('YYYY-MM-DD');

            await api.post('/patients', { ...newPatient, birthDate: formattedDate });

            setOpen(false);
            setNewPatient({ firstName: '', lastName: '', middleName: '', gender: 'MALE', birthDate: null, policyNumber: '' });
            setErrors({});
            fetchPatients();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Ошибка при создании.");
        }
    };

    const handleInputChange = (field, value) => {
        setNewPatient({ ...newPatient, [field]: value });
        if (errors[field]) {
            setErrors({ ...errors, [field]: null });
        }
    };

    return (
        <>
            <Navbar />

            <div className="patients-container">
                <div className="page-header">
                    <h1>Пациенты</h1>
                    <button className="action-btn btn-primary" onClick={() => setOpen(true)}>
                        <AddIcon fontSize="small" />
                        Добавить пациента
                    </button>
                </div>

                <div className="search-wrapper">
                    <SearchIcon className="search-icon" fontSize="small" />
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Поиск по фамилии или имени..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                    />
                </div>

                <div className="table-wrapper">
                    <table className="patients-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Фамилия</th>
                                <th>Имя</th>
                                <th>Отчество</th>
                                <th>Пол</th>
                                <th>Дата рождения</th>
                                <th>Полис ОМС</th>
                                <th style={{textAlign: 'right'}}>Действия</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map((patient) => (
                                <tr key={patient.id}>
                                    <td>#{patient.id}</td>
                                    <td style={{fontWeight: 500}}>{patient.lastName}</td>
                                    <td>{patient.firstName}</td>
                                    <td>{patient.middleName}</td>
                                    <td>
                                        {patient.gender === 'MALE' ? 'Мужской' : (patient.gender === 'FEMALE' ? 'Женский' : 'Не указан')}
                                    </td>
                                    <td>{dayjs(patient.birthDate).format('DD.MM.YYYY')}</td>
                                    <td>{patient.policyNumber}</td>
                                    <td style={{textAlign: 'right'}}>
                                        <button
                                            className="btn-card"
                                            onClick={() => navigate(`/patients/${patient.id}`)}
                                        >
                                            Карта
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {patients.length === 0 && (
                                <tr>
                                    <td colSpan="8" style={{textAlign: 'center', padding: '2rem', color: '#9ca3af'}}>
                                        Пациенты не найдены
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    <div className="pagination-wrapper">
                        <div className="pagination-info">
                            Всего: {totalElements} | Страница {page + 1} из {totalPages || 1}
                            <select
                                className="rows-select"
                                value={rowsPerPage}
                                onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(0); }}
                            >
                                <option value={5}>5 строк</option>
                                <option value={10}>10 строк</option>
                                <option value={25}>25 строк</option>
                            </select>
                        </div>
                        <div className="pagination-controls">
                            <button
                                className="page-btn"
                                disabled={page === 0}
                                onClick={() => setPage(p => p - 1)}
                            >
                                <ChevronLeftIcon fontSize="small" style={{verticalAlign: 'middle'}}/>
                            </button>
                            <button
                                className="page-btn"
                                disabled={page >= totalPages - 1}
                                onClick={() => setPage(p => p + 1)}
                            >
                                <ChevronRightIcon fontSize="small" style={{verticalAlign: 'middle'}}/>
                            </button>
                        </div>
                    </div>
                </div>

                {open && (
                    <div className="modal-overlay" onClick={() => setOpen(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Новый пациент</h2>
                            </div>

                            <form onSubmit={handleCreate}>
                                <div className="form-group">
                                    <label>Фамилия</label>
                                    <input
                                        type="text"
                                        className={`custom-input ${errors.lastName ? 'error' : ''}`}
                                        value={newPatient.lastName}
                                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                                    />
                                    {errors.lastName && <span className="error-message-small">{errors.lastName}</span>}
                                </div>

                                <div className="form-group">
                                    <label>Имя</label>
                                    <input
                                        type="text"
                                        className={`custom-input ${errors.firstName ? 'error' : ''}`}
                                        value={newPatient.firstName}
                                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                                    />
                                    {errors.firstName && <span className="error-message-small">{errors.firstName}</span>}
                                </div>

                                <div className="form-group">
                                    <label>Отчество</label>
                                    <input
                                        type="text"
                                        className="custom-input"
                                        value={newPatient.middleName}
                                        onChange={(e) => handleInputChange('middleName', e.target.value)}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Пол</label>
                                        <select
                                            className="custom-select"
                                            value={newPatient.gender}
                                            onChange={(e) => handleInputChange('gender', e.target.value)}
                                        >
                                            <option value="MALE">Мужской</option>
                                            <option value="FEMALE">Женский</option>
                                        </select>
                                </div>

                                <div className="form-group">
                                    <label>Дата рождения</label>
                                    <DatePicker
                                        selected={newPatient.birthDate}
                                        onChange={(date) => handleInputChange('birthDate', date)}
                                        dateFormat="dd.MM.yyyy"
                                        locale="ru"
                                        placeholderText="ДД.ММ.ГГГГ"
                                        showYearDropdown
                                        scrollableYearDropdown
                                        yearDropdownItemNumber={100}
                                        className={`custom-input ${errors.birthDate ? 'error' : ''}`}
                                    />
                                    {errors.birthDate && <span className="error-message-small">{errors.birthDate}</span>}
                                </div>

                                <div className="form-group">
                                    <label>Номер полиса ОМС</label>
                                    <input
                                        type="text"
                                        className={`custom-input ${errors.policyNumber ? 'error' : ''}`}
                                        value={newPatient.policyNumber}
                                        onChange={(e) => handleInputChange('policyNumber', e.target.value)}
                                        placeholder="16 цифр"
                                        maxLength={16}
                                    />
                                    {errors.policyNumber && <span className="error-message-small">{errors.policyNumber}</span>}
                                </div>

                                <div className="modal-actions">
                                    <button type="button" className="action-btn btn-outline" onClick={() => setOpen(false)}>
                                        Отмена
                                    </button>
                                    <button type="submit" className="action-btn btn-primary">
                                        Создать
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

export default PatientsPage;
