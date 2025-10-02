import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Avatar,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Paper,
  Badge,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  TableRestaurant,
  Person,
  Phone,
  Email,
  Schedule,
  CheckCircle,
  Cancel,
  Warning,
} from '@mui/icons-material';
import { Table, Reservation } from '../../types';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`table-tabpanel-${index}`}
      aria-labelledby={`table-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const TableManagement: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [tables, setTables] = useState<Table[]>([
    {
      id: '1',
      number: 'Masa 1',
      capacity: 4,
      type: 'indoor',
      status: 'occupied',
      position: { x: 100, y: 100 },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      number: 'Masa 2',
      capacity: 2,
      type: 'window',
      status: 'available',
      position: { x: 200, y: 100 },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      number: 'Masa 3',
      capacity: 6,
      type: 'outdoor',
      status: 'reserved',
      position: { x: 300, y: 100 },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      number: 'Masa 4',
      capacity: 4,
      type: 'indoor',
      status: 'available',
      position: { x: 100, y: 200 },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  const [reservations, setReservations] = useState<Reservation[]>([
    {
      id: '1',
      customerName: 'Ahmet Yılmaz',
      customerPhone: '0532 123 45 67',
      customerEmail: 'ahmet@email.com',
      tableId: '3',
      table: tables[2],
      date: '2024-01-15',
      time: '19:00',
      duration: 120,
      partySize: 4,
      status: 'confirmed',
      specialRequests: 'Pencere kenarı masa',
      notes: 'Doğum günü kutlaması',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      customerName: 'Ayşe Demir',
      customerPhone: '0533 987 65 43',
      tableId: '2',
      table: tables[1],
      date: '2024-01-15',
      time: '20:30',
      duration: 90,
      partySize: 2,
      status: 'pending',
      specialRequests: 'Romantik masa',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  const [openTableDialog, setOpenTableDialog] = useState(false);
  const [editingTable, setEditingTable] = useState<Table | null>(null);
  const [tableFormData, setTableFormData] = useState({
    number: '',
    capacity: 2,
    type: 'indoor' as 'indoor' | 'outdoor' | 'window',
    isActive: true,
  });

  const [openReservationDialog, setOpenReservationDialog] = useState(false);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);
  const [reservationFormData, setReservationFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    tableId: '',
    date: '',
    time: '',
    duration: 120,
    partySize: 2,
    specialRequests: '',
    notes: '',
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleOpenTableDialog = (table?: Table) => {
    if (table) {
      setEditingTable(table);
      setTableFormData({
        number: table.number,
        capacity: table.capacity,
        type: table.type,
        isActive: table.isActive,
      });
    } else {
      setEditingTable(null);
      setTableFormData({
        number: '',
        capacity: 2,
        type: 'indoor',
        isActive: true,
      });
    }
    setOpenTableDialog(true);
  };

  const handleCloseTableDialog = () => {
    setOpenTableDialog(false);
    setEditingTable(null);
  };

  const handleSaveTable = () => {
    const newTable: Table = {
      id: editingTable?.id || Date.now().toString(),
      number: tableFormData.number,
      capacity: tableFormData.capacity,
      type: tableFormData.type,
      status: 'available',
      position: editingTable?.position || { x: 0, y: 0 },
      isActive: tableFormData.isActive,
      createdAt: editingTable?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingTable) {
      setTables(tables.map(t => t.id === editingTable.id ? newTable : t));
    } else {
      setTables([...tables, newTable]);
    }

    handleCloseTableDialog();
  };

  const handleDeleteTable = (tableId: string) => {
    setTables(tables.filter(t => t.id !== tableId));
  };

  const handleOpenReservationDialog = (reservation?: Reservation) => {
    if (reservation) {
      setEditingReservation(reservation);
      setReservationFormData({
        customerName: reservation.customerName,
        customerPhone: reservation.customerPhone,
        customerEmail: reservation.customerEmail || '',
        tableId: reservation.tableId,
        date: reservation.date,
        time: reservation.time,
        duration: reservation.duration,
        partySize: reservation.partySize,
        specialRequests: reservation.specialRequests || '',
        notes: reservation.notes || '',
      });
    } else {
      setEditingReservation(null);
      setReservationFormData({
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        tableId: '',
        date: '',
        time: '',
        duration: 120,
        partySize: 2,
        specialRequests: '',
        notes: '',
      });
    }
    setOpenReservationDialog(true);
  };

  const handleCloseReservationDialog = () => {
    setOpenReservationDialog(false);
    setEditingReservation(null);
  };

  const handleSaveReservation = () => {
    const newReservation: Reservation = {
      id: editingReservation?.id || Date.now().toString(),
      customerName: reservationFormData.customerName,
      customerPhone: reservationFormData.customerPhone,
      customerEmail: reservationFormData.customerEmail,
      tableId: reservationFormData.tableId,
      table: tables.find(t => t.id === reservationFormData.tableId),
      date: reservationFormData.date,
      time: reservationFormData.time,
      duration: reservationFormData.duration,
      partySize: reservationFormData.partySize,
      status: 'pending',
      specialRequests: reservationFormData.specialRequests,
      notes: reservationFormData.notes,
      createdAt: editingReservation?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingReservation) {
      setReservations(reservations.map(r => r.id === editingReservation.id ? newReservation : r));
    } else {
      setReservations([...reservations, newReservation]);
    }

    handleCloseReservationDialog();
  };

  const handleReservationStatusChange = (reservationId: string, status: Reservation['status']) => {
    setReservations(reservations.map(r => 
      r.id === reservationId ? { ...r, status } : r
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'success';
      case 'occupied': return 'error';
      case 'reserved': return 'warning';
      case 'maintenance': return 'default';
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available': return 'Boş';
      case 'occupied': return 'Dolu';
      case 'reserved': return 'Rezervasyonlu';
      case 'maintenance': return 'Bakımda';
      case 'confirmed': return 'Onaylandı';
      case 'pending': return 'Beklemede';
      case 'cancelled': return 'İptal Edildi';
      default: return status;
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'indoor': return 'İç Mekan';
      case 'outdoor': return 'Dış Mekan';
      case 'window': return 'Pencere Kenarı';
      default: return type;
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Masa Yönetimi
        </Typography>
      </Box>

      <Paper sx={{ width: '100%' }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="masa yönetimi sekmeleri">
          <Tab label="Masa Planı" />
          <Tab label="Rezervasyonlar" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">
              Masa Listesi
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => handleOpenTableDialog()}
            >
              Yeni Masa Ekle
            </Button>
          </Box>

          <Grid container spacing={3}>
            {tables.map((table) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={table.id}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Badge
                        color={getStatusColor(table.status) as any}
                        variant="dot"
                        sx={{ mr: 2 }}
                      >
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          <TableRestaurant />
                        </Avatar>
                      </Badge>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" gutterBottom>
                          {table.number}
                        </Typography>
                        <Chip
                          label={getStatusText(table.status)}
                          size="small"
                          color={getStatusColor(table.status) as any}
                        />
                      </Box>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        Kapasite: {table.capacity} kişi
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Tür: {getTypeText(table.type)}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Chip
                        label={table.isActive ? 'Aktif' : 'Pasif'}
                        size="small"
                        color={table.isActive ? 'success' : 'default'}
                      />
                      <Box>
                        <IconButton
                          size="small"
                          onClick={() => handleOpenTableDialog(table)}
                          color="primary"
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteTable(table.id)}
                          color="error"
                        >
                          <Delete />
                        </IconButton>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">
              Rezervasyon Listesi
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => handleOpenReservationDialog()}
            >
              Yeni Rezervasyon
            </Button>
          </Box>

          <List>
            {reservations.map((reservation, index) => (
              <React.Fragment key={reservation.id}>
                <ListItem>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="h6">
                          {reservation.customerName}
                        </Typography>
                        <Chip
                          label={getStatusText(reservation.status)}
                          size="small"
                          color={getStatusColor(reservation.status) as any}
                        />
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Phone sx={{ fontSize: 16 }} />
                          <Typography variant="body2">
                            {reservation.customerPhone}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <TableRestaurant sx={{ fontSize: 16 }} />
                          <Typography variant="body2">
                            {reservation.table?.number} - {reservation.partySize} kişi
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Schedule sx={{ fontSize: 16 }} />
                          <Typography variant="body2">
                            {reservation.date} {reservation.time}
                          </Typography>
                        </Box>
                        {reservation.specialRequests && (
                          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                            Özel İstek: {reservation.specialRequests}
                          </Typography>
                        )}
                      </Box>
                    }
                  />
                  <ListItemSecondaryAction>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {reservation.status === 'pending' && (
                        <>
                          <IconButton
                            size="small"
                            onClick={() => handleReservationStatusChange(reservation.id, 'confirmed')}
                            color="success"
                          >
                            <CheckCircle />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleReservationStatusChange(reservation.id, 'cancelled')}
                            color="error"
                          >
                            <Cancel />
                          </IconButton>
                        </>
                      )}
                      <IconButton
                        size="small"
                        onClick={() => handleOpenReservationDialog(reservation)}
                        color="primary"
                      >
                        <Edit />
                      </IconButton>
                    </Box>
                  </ListItemSecondaryAction>
                </ListItem>
                {index < reservations.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </TabPanel>
      </Paper>

      {/* Masa Ekleme/Düzenleme Dialog */}
      <Dialog open={openTableDialog} onClose={handleCloseTableDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingTable ? 'Masa Düzenle' : 'Yeni Masa Ekle'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Masa Numarası"
                value={tableFormData.number}
                onChange={(e) => setTableFormData({ ...tableFormData, number: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Kapasite"
                type="number"
                value={tableFormData.capacity}
                onChange={(e) => setTableFormData({ ...tableFormData, capacity: Number(e.target.value) })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FormControl fullWidth required>
                <InputLabel>Masa Türü</InputLabel>
                <Select
                  value={tableFormData.type}
                  onChange={(e) => setTableFormData({ ...tableFormData, type: e.target.value as any })}
                  label="Masa Türü"
                >
                  <MenuItem value="indoor">İç Mekan</MenuItem>
                  <MenuItem value="outdoor">Dış Mekan</MenuItem>
                  <MenuItem value="window">Pencere Kenarı</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={tableFormData.isActive}
                    onChange={(e) => setTableFormData({ ...tableFormData, isActive: e.target.checked })}
                  />
                }
                label="Aktif"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseTableDialog}>İptal</Button>
          <Button onClick={handleSaveTable} variant="contained">
            {editingTable ? 'Güncelle' : 'Ekle'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Rezervasyon Ekleme/Düzenleme Dialog */}
      <Dialog open={openReservationDialog} onClose={handleCloseReservationDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingReservation ? 'Rezervasyon Düzenle' : 'Yeni Rezervasyon'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Müşteri Adı"
                value={reservationFormData.customerName}
                onChange={(e) => setReservationFormData({ ...reservationFormData, customerName: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Telefon"
                value={reservationFormData.customerPhone}
                onChange={(e) => setReservationFormData({ ...reservationFormData, customerPhone: e.target.value })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="E-posta"
                type="email"
                value={reservationFormData.customerEmail}
                onChange={(e) => setReservationFormData({ ...reservationFormData, customerEmail: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl fullWidth required>
                <InputLabel>Masa</InputLabel>
                <Select
                  value={reservationFormData.tableId}
                  onChange={(e) => setReservationFormData({ ...reservationFormData, tableId: e.target.value })}
                  label="Masa"
                >
                  {tables.filter(t => t.isActive).map((table) => (
                    <MenuItem key={table.id} value={table.id}>
                      {table.number} ({table.capacity} kişi)
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Tarih"
                type="date"
                value={reservationFormData.date}
                onChange={(e) => setReservationFormData({ ...reservationFormData, date: e.target.value })}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Saat"
                type="time"
                value={reservationFormData.time}
                onChange={(e) => setReservationFormData({ ...reservationFormData, time: e.target.value })}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Süre (dakika)"
                type="number"
                value={reservationFormData.duration}
                onChange={(e) => setReservationFormData({ ...reservationFormData, duration: Number(e.target.value) })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Kişi Sayısı"
                type="number"
                value={reservationFormData.partySize}
                onChange={(e) => setReservationFormData({ ...reservationFormData, partySize: Number(e.target.value) })}
                required
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Özel İstekler"
                multiline
                rows={2}
                value={reservationFormData.specialRequests}
                onChange={(e) => setReservationFormData({ ...reservationFormData, specialRequests: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Notlar"
                multiline
                rows={2}
                value={reservationFormData.notes}
                onChange={(e) => setReservationFormData({ ...reservationFormData, notes: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseReservationDialog}>İptal</Button>
          <Button onClick={handleSaveReservation} variant="contained">
            {editingReservation ? 'Güncelle' : 'Ekle'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TableManagement;
