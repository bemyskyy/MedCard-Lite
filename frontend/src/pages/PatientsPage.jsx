import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    Container, Typography, TextField, Button, Table, TableBody, 
    TableCell, TableContainer, TableHead, TableRow, Paper, 
    Dialog, DialogTitle, DialogContent, DialogActions, Box 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';

const PatientsPage = () => {
    const [patients, setPatients] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();
    
    const [newPatient, setNewPatient] = useState({
        firstName: '',
        lastName: '',
        middleName: '',
        birthDate: '',
        policyNumber: ''
    });

    // --- 1. Сначала объявляем функцию ---
    const fetchPatients = async () => {
        try {
            const url = searchQuery ? `/patients/search?query=${searchQuery}` : '/patients';
            const response = await api.get(url);
            setPatients(response.data);
        } catch (error) {
            console.error("Ошибка загрузки пациентов", error);
        }
    };

    // --- 2. Потом её используем в эффекте ---
    useEffect(() => {
        fetchPatients();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); 

    const handleSearch = () => {
        fetchPatients();
    };

    const handleCreate = async () => {
        try {
            await api.post('/patients', newPatient);
            setOpen(false);
            setNewPatient({ firstName: '', lastName: '', middleName: '', birthDate: '', policyNumber: '' });
            fetchPatients();
        } catch (error) {
            // Исправляем warning: используем переменную error
            console.error("Ошибка создания:", error); 
            alert("Ошибка при создании. Возможно, такой полис уже есть.");
        }
    };

    return (
        <>
            <Navbar />
            <Container maxWidth="lg" sx={{ mt: 4 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <Typography variant="h4">Пациенты</Typography>
                    <Button 
                        variant="contained" 
                        startIcon={<AddIcon />} 
                        onClick={() => setOpen(true)}
                    >
                        Добавить пациента
                    </Button>
                </Box>

                <Box display="flex" gap={2} mb={3}>
                    <TextField 
                        label="Поиск по фамилии" 
                        variant="outlined" 
                        fullWidth 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <Button variant="outlined" onClick={handleSearch} startIcon={<SearchIcon />}>
                        Найти
                    </Button>
                </Box>

                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                <TableCell>ID</TableCell>
                                <TableCell>Фамилия</TableCell>
                                <TableCell>Имя</TableCell>
                                <TableCell>Отчество</TableCell>
                                <TableCell>Дата рождения</TableCell>
                                <TableCell>Полис ОМС</TableCell>
                                <TableCell>Действия</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {patients.map((patient) => (
                                <TableRow key={patient.id} hover>
                                    <TableCell>{patient.id}</TableCell>
                                    <TableCell>{patient.lastName}</TableCell>
                                    <TableCell>{patient.firstName}</TableCell>
                                    <TableCell>{patient.middleName}</TableCell>
                                    <TableCell>{patient.birthDate}</TableCell>
                                    <TableCell>{patient.policyNumber}</TableCell>
                                    <TableCell>
                                        <Button 
                                            size="small" 
                                            variant="outlined"
                                            onClick={() => navigate(`/patients/${patient.id}`)}
                                        >
                                            Карта
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {patients.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={7} align="center">Пациенты не найдены</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Dialog open={open} onClose={() => setOpen(false)}>
                    <DialogTitle>Новый пациент</DialogTitle>
                    <DialogContent>
                        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 400 }}>
                            <TextField label="Фамилия" required 
                                value={newPatient.lastName} 
                                onChange={(e) => setNewPatient({...newPatient, lastName: e.target.value})} 
                            />
                            <TextField label="Имя" required 
                                value={newPatient.firstName} 
                                onChange={(e) => setNewPatient({...newPatient, firstName: e.target.value})} 
                            />
                            <TextField label="Отчество" 
                                value={newPatient.middleName} 
                                onChange={(e) => setNewPatient({...newPatient, middleName: e.target.value})} 
                            />
                            <TextField label="Дата рождения" type="date" InputLabelProps={{ shrink: true }} required 
                                value={newPatient.birthDate} 
                                onChange={(e) => setNewPatient({...newPatient, birthDate: e.target.value})} 
                            />
                            <TextField label="Номер полиса" required 
                                value={newPatient.policyNumber} 
                                onChange={(e) => setNewPatient({...newPatient, policyNumber: e.target.value})} 
                            />
                        </Box>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpen(false)}>Отмена</Button>
                        <Button onClick={handleCreate} variant="contained">Создать</Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </>
    );
};

export default PatientsPage;
