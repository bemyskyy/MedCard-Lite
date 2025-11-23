import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
    Container, Typography, Paper, Box, Divider, Button, 
    Dialog, DialogTitle, DialogContent, DialogActions, 
    TextField, MenuItem, Card, CardContent, Grid, Chip 
} from '@mui/material';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';
import dayjs from 'dayjs';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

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

    const handleCreateVisit = async () => {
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
        }
    };

    const handleDownloadPdf = async () => {
        try {
            const response = await api.get(`/reports/patient/${id}`, {
                responseType: 'blob', // ВАЖНО: говорим, что ждем файл
            });

            // Магия JS для скачивания файла из памяти браузера
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `История_${patient.lastName}.pdf`); // Имя файла
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Ошибка скачивания:", error);
            alert("Не удалось скачать файл");
        }
    };

    if (!patient) return <Typography>Загрузка...</Typography>;

    return (
        <>
            <Navbar />
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Paper sx={{ p: 3, mb: 4, backgroundColor: '#e3f2fd' }}>
                    <Box display="flex" justifyContent="space-between">
                        <Box>
                            <Typography variant="h4">{patient.lastName} {patient.firstName} {patient.middleName}</Typography>
                            <Typography variant="body1" color="textSecondary">
                                Дата рождения: {dayjs(patient.birthDate).format('DD.MM.YYYY')}
                            </Typography>
                            <Typography variant="body1" color="textSecondary">Полис ОМС: {patient.policyNumber}</Typography>
                        </Box>
                        <Box display="flex" gap={2}>
                            <Button 
                                variant="outlined" 
                                startIcon={<FileDownloadIcon />}
                                onClick={handleDownloadPdf}
                                sx={{ height: 50 }}
                            >
                                Скачать выписку
                            </Button>
                            <Button variant="contained" color="primary" onClick={() => setOpen(true)} sx={{ height: 50 }}>
                                Новый визит
                            </Button>
                        </Box>
                    </Box>
                </Paper>

                <Typography variant="h5" gutterBottom>История болезни</Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {visits.length === 0 ? (
                        <Typography color="textSecondary">Записей пока нет.</Typography>
                    ) : (
                        visits.map((visit) => (
                            <Card key={visit.id} variant="outlined">
                                <CardContent>
                                    <Box display="flex" justifyContent="space-between" mb={1}>
                                        <Typography variant="h6" color="primary">
                                            {visit.diagnosis}
                                        </Typography>
                                        <Chip 
                                            label={dayjs(visit.visitDate).format('DD.MM.YYYY HH:mm')} 
                                            size="small" 
                                        />
                                    </Box>
                                    <Typography variant="body2" paragraph>
                                        <strong>Лечение:</strong> {visit.treatment}
                                    </Typography>
                                    <Divider sx={{ my: 1 }} />
                                    <Typography variant="caption" color="textSecondary">
                                        Врач: {visit.doctorName}
                                    </Typography>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </Box>

                <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
                    <DialogTitle>Запись приема</DialogTitle>
                    <DialogContent>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                            <TextField
                                select
                                label="Врач"
                                required
                                value={newVisit.doctorId}
                                onChange={(e) => setNewVisit({...newVisit, doctorId: e.target.value})}
                            >
                                {doctors.map((doc) => (
                                    <MenuItem key={doc.id} value={doc.id}>
                                        {doc.lastName} {doc.firstName} ({doc.specialty})
                                    </MenuItem>
                                ))}
                            </TextField>

                            <TextField
                                label="Диагноз"
                                multiline
                                rows={2}
                                value={newVisit.diagnosis}
                                onChange={(e) => setNewVisit({...newVisit, diagnosis: e.target.value})}
                            />
                            <TextField
                                label="Назначенное лечение"
                                multiline
                                rows={4}
                                value={newVisit.treatment}
                                onChange={(e) => setNewVisit({...newVisit, treatment: e.target.value})}
                            />
                        </Box>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpen(false)}>Отмена</Button>
                        <Button onClick={handleCreateVisit} variant="contained">Сохранить</Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </>
    );
};

export default PatientDetailsPage;
