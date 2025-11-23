import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    Container, Typography, TextField, Button, Table, TableBody, 
    TableCell, TableContainer, TableHead, TableRow, Paper, 
    Dialog, DialogTitle, DialogContent, DialogActions, Box,
    TablePagination // <--- Импортируем пагинатор
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';

const PatientsPage = () => {
    // Данные
    const [patients, setPatients] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    
    // Пагинация
    const [page, setPage] = useState(0); // Текущая страница (начинается с 0)
    const [rowsPerPage, setRowsPerPage] = useState(10); // Размер страницы
    const [totalElements, setTotalElements] = useState(0); // Всего записей в базе

    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    
    const [newPatient, setNewPatient] = useState({
        firstName: '', lastName: '', middleName: '', birthDate: null, policyNumber: ''
    });

    // --- УМНАЯ ЗАГРУЗКА ДАННЫХ ---
    const fetchPatients = async () => {
        try {
            // Формируем URL с параметрами: ?page=0&size=10&query=Иванов
            const params = {
                page: page,
                size: rowsPerPage,
            };
            if (searchQuery) {
                params.query = searchQuery;
            }

            const response = await api.get('/patients', { params });
            
            // Spring Page возвращает: { content: [...], totalElements: 100, ... }
            setPatients(response.data.content);
            setTotalElements(response.data.totalElements);
        } catch (error) {
            console.error("Ошибка загрузки пациентов", error);
        }
    };

    // --- ЭФФЕКТ: РЕАЛЬНОЕ ВРЕМЯ + DEBOUNCE ---
    useEffect(() => {
        // Создаем таймер: если пользователь не печатает 500мс, делаем запрос
        const delayDebounceFn = setTimeout(() => {
            fetchPatients();
        }, 500);

        // Если пользователь нажал кнопку до истечения таймера, очищаем его
        return () => clearTimeout(delayDebounceFn);
        
        // Перезапускаем эффект, если изменился поиск или страница
    }, [searchQuery, page, rowsPerPage]);


    // Обработчик смены страницы
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    // Обработчик смены кол-ва строк на странице
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0); // Сбрасываем на первую страницу
    };

    // Сброс поиска
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        setPage(0); // При новом поиске всегда идем на 1 страницу
    };

    const handleCreate = async () => {
        if (!newPatient.lastName || !newPatient.firstName || !newPatient.birthDate || !newPatient.policyNumber) {
            alert("Пожалуйста, заполните все обязательные поля!");
            return;
        }
        try {
            const formattedDate = dayjs(newPatient.birthDate).format('YYYY-MM-DD');
            await api.post('/patients', { ...newPatient, birthDate: formattedDate });
            setOpen(false);
            setNewPatient({ firstName: '', lastName: '', middleName: '', birthDate: null, policyNumber: '' });
            fetchPatients();
        } catch (error) {
            console.error("Ошибка создания:", error); 
            alert(error.response?.data?.message || "Ошибка при создании.");
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
            <Navbar />
            <Container maxWidth="lg" sx={{ mt: 4 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <Typography variant="h4">Пациенты</Typography>
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
                        Добавить пациента
                    </Button>
                </Box>

                {/* Поиск теперь работает автоматически при вводе */}
                <Box mb={3}>
                    <TextField 
                        label="Поиск по фамилии или имени..." 
                        variant="outlined" 
                        fullWidth 
                        value={searchQuery}
                        onChange={handleSearchChange} // Сразу обновляем стейт и запускаем useEffect
                        InputProps={{
                            endAdornment: <SearchIcon color="action" />
                        }}
                    />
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
                                    <TableCell>{dayjs(patient.birthDate).format('DD.MM.YYYY')}</TableCell>
                                    <TableCell>{patient.policyNumber}</TableCell>
                                    <TableCell>
                                        <Button size="small" variant="outlined" onClick={() => navigate(`/patients/${patient.id}`)}>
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
                    
                    {/* --- КОМПОНЕНТ ПАГИНАЦИИ --- */}
                    <TablePagination
                        component="div"
                        count={totalElements} // Сколько всего записей в базе
                        page={page} // Текущая страница
                        onPageChange={handleChangePage}
                        rowsPerPage={rowsPerPage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        rowsPerPageOptions={[5, 10, 25]} // Варианты выбора
                        labelRowsPerPage="Строк на странице:"
                    />
                </TableContainer>

                <Dialog open={open} onClose={() => setOpen(false)}>
                   {/* ... Твой код диалога (без изменений) ... */}
                   <DialogTitle>Новый пациент</DialogTitle>
                    <DialogContent>
                        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 400 }}>
                            <TextField label="Фамилия" required value={newPatient.lastName} onChange={(e) => setNewPatient({...newPatient, lastName: e.target.value})} />
                            <TextField label="Имя" required value={newPatient.firstName} onChange={(e) => setNewPatient({...newPatient, firstName: e.target.value})} />
                            <TextField label="Отчество" value={newPatient.middleName} onChange={(e) => setNewPatient({...newPatient, middleName: e.target.value})} />
                            <DatePicker label="Дата рождения" value={newPatient.birthDate} onChange={(newValue) => setNewPatient({...newPatient, birthDate: newValue})} slotProps={{ textField: { fullWidth: true, required: true } }} />
                            <TextField label="Номер полиса" required value={newPatient.policyNumber} onChange={(e) => setNewPatient({...newPatient, policyNumber: e.target.value})} />
                        </Box>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpen(false)}>Отмена</Button>
                        <Button onClick={handleCreate} variant="contained">Создать</Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </LocalizationProvider>
    );
};

export default PatientsPage;
