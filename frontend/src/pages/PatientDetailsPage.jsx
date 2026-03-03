import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';
import dayjs from 'dayjs';
import './PatientDetailsPage.css';

import FileDownloadIcon from '@mui/icons-material/FileDownload';
import AddIcon from '@mui/icons-material/Add';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import PersonIcon from '@mui/icons-material/Person';

const PatientDetailsPage = () => {
    const { id } = useParams(); 
    const [patient, setPatient] = useState(null);
    const [visits, setVisits] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [open, setOpen] = useState(false);
    const [newVisit, setNewVisit] = useState({
        diagnosis: '',
        treatment: '',
        doctorId: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [patientRes, visitsRes, doctorsRes] = await Promise.all([
                    api.get(`/patients/${id}`),
                    api.get(`/visits/patient/${id}`),
                    api.get('/doctors')
                ]);
                
                setPatient(patientRes.data);
                setVisits(visitsRes.data);
                setDoctors(doctorsRes.data);
            } catch (error) {
                console.error("Ошибка загрузки данных", error);
            }
        };
        fetchData();
    }, [id]);

    const handleCreateVisit = async (e) => {
        e.preventDefault();
        try {
            const visitDto = {
                patientId: id,
                doctorId: newVisit.doctorId,
                diagnosis: newVisit.diagnosis,
                treatment: newVisit.treatment
            };

            await api.post('/visits', visitDto);
            
            const updatedVisits = await api.get(`/visits/patient/${id}`);
            setVisits(updatedVisits.data);
            
            setOpen(false);
            setNewVisit({ diagnosis: '', treatment: '', doctorId: '' });
        } catch (error) {
            console.error("Ошибка при создании визита", error);
            alert("Не удалось сохранить визит");
        }
    };

    const handleDownloadPdf = async () => {
        try {
            const response = await api.get(`/reports/patient/${id}`, {
                responseType: 'blob',
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `История_${patient.lastName}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Ошибка скачивания:", error);
            alert("Не удалось скачать файл");
        }
    };

    if (!patient) return <div className="loading">Загрузка...</div>;

    return (
        <>
            <Navbar />
            <div className="details-container">
                
                <div className="patient-header-card">
                    <div className="patient-info">
                        <h1>{patient.lastName} {patient.firstName} {patient.middleName}</h1>
                        <div className="patient-meta" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                            <span className="meta-item">
                                <span className="meta-label">Пол:</span>
                                {patient.gender === 'MALE' ? 'Мужской' : 'Женский'}
                            </span>
                            <span className="meta-item">
                                <span className="meta-label">Дата рождения:</span> 
                                {dayjs(patient.birthDate).format('DD.MM.YYYY')}
                            </span>
                            <span className="meta-item">
                                <span className="meta-label">Полис ОМС:</span> 
                                {patient.policyNumber}
                            </span>
                        </div>
                    </div>
                    
                    <div className="header-actions">
                        <button className="action-btn btn-outline" onClick={handleDownloadPdf}>
                            <FileDownloadIcon fontSize="small" />
                            Выписка
                        </button>
                        <button className="action-btn btn-primary" onClick={() => setOpen(true)}>
                            <AddIcon fontSize="small" />
                            Новый визит
                        </button>
                    </div>
                </div>

                <h2 className="history-title">История болезни</h2>
                
                <div className="timeline">
                    {visits.length === 0 ? (
                        <div className="empty-state">
                            История посещений пуста.
                        </div>
                    ) : (
                        visits.map((visit) => (
                            <div key={visit.id} className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="visit-card">
                                    <div className="visit-header">
                                        <span className="visit-diagnosis">
                                            <MedicalServicesIcon fontSize="small" style={{marginRight: '8px', verticalAlign: 'middle'}}/>
                                            {visit.diagnosis}
                                        </span>
                                        <span className="visit-date">
                                            {dayjs(visit.visitDate).format('DD.MM.YYYY HH:mm')}
                                        </span>
                                    </div>
                                    
                                    <div className="visit-body">
                                        <span className="treatment-label">Назначенное лечение</span>
                                        <p className="treatment-text">{visit.treatment}</p>
                                    </div>
                                    
                                    <div className="visit-footer">
                                        <PersonIcon fontSize="small" color="action" />
                                        Врач: {visit.doctorName}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {open && (
                    <div className="modal-overlay" onClick={() => setOpen(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Запись приема</h2>
                            </div>

                            <form onSubmit={handleCreateVisit}>
                                <div className="form-group">
                                    <label>Врач</label>
                                    <select 
                                        className="custom-select"
                                        required
                                        value={newVisit.doctorId}
                                        onChange={(e) => setNewVisit({...newVisit, doctorId: e.target.value})}
                                    >
                                        <option value="" disabled>Выберите врача</option>
                                        {doctors.map((doc) => (
                                            <option key={doc.id} value={doc.id}>
                                                {doc.lastName} {doc.firstName} ({doc.specialty})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Диагноз</label>
                                    <input 
                                        type="text"
                                        className="custom-input"
                                        required
                                        placeholder="Например: ОРВИ"
                                        value={newVisit.diagnosis}
                                        onChange={(e) => setNewVisit({...newVisit, diagnosis: e.target.value})}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Назначенное лечение</label>
                                    <textarea 
                                        className="custom-textarea"
                                        rows="4"
                                        required
                                        placeholder="Опишите план лечения..."
                                        value={newVisit.treatment}
                                        onChange={(e) => setNewVisit({...newVisit, treatment: e.target.value})}
                                    />
                                </div>

                                <div className="modal-actions">
                                    <button type="button" className="action-btn btn-outline" onClick={() => setOpen(false)}>
                                        Отмена
                                    </button>
                                    <button type="submit" className="action-btn btn-primary">
                                        Сохранить запись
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

export default PatientDetailsPage;
