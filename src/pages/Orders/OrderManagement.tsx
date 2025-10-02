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
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Paper,
  Badge,
  Stepper,
  Step,
  StepLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  ShoppingCart,
  Restaurant,
  TableRestaurant,
  Person,
  AttachMoney,
  Schedule,
  CheckCircle,
  Cancel,
  LocalShipping,
  Kitchen,
  Receipt,
  ExpandMore,
  Add,
  Remove,
} from '@mui/icons-material';
import { Order, OrderItem, Product, Table } from '../../types';

const OrderManagement: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      orderNumber: 'ORD-001',
      tableId: '1',
      table: { id: '1', number: 'Masa 1', capacity: 4, type: 'indoor', status: 'occupied', position: { x: 0, y: 0 }, isActive: true, createdAt: '', updatedAt: '' },
      items: [
        {
          id: '1',
          productId: '1',
          product: { id: '1', name: 'Adana Kebap', description: 'Acılı kıyma', price: 150, categoryId: '1', isActive: true, isAvailable: true, sortOrder: 1, createdAt: '', updatedAt: '' },
          quantity: 2,
          unitPrice: 150,
          totalPrice: 300,
        },
        {
          id: '2',
          productId: '2',
          product: { id: '2', name: 'Ayran', description: 'Ev yapımı', price: 8, categoryId: '2', isActive: true, isAvailable: true, sortOrder: 1, createdAt: '', updatedAt: '' },
          quantity: 2,
          unitPrice: 8,
          totalPrice: 16,
        },
      ],
      subtotal: 316,
      tax: 57,
      discount: 0,
      total: 373,
      status: 'preparing',
      paymentStatus: 'pending',
      orderType: 'dine-in',
      notes: 'Acısız olsun',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      orderNumber: 'ORD-002',
      tableId: '2',
      table: { id: '2', number: 'Masa 2', capacity: 2, type: 'window', status: 'occupied', position: { x: 0, y: 0 }, isActive: true, createdAt: '', updatedAt: '' },
      items: [
        {
          id: '3',
          productId: '3',
          product: { id: '3', name: 'Lahmacun', description: 'İnce hamur', price: 25, categoryId: '1', isActive: true, isAvailable: true, sortOrder: 2, createdAt: '', updatedAt: '' },
          quantity: 3,
          unitPrice: 25,
          totalPrice: 75,
        },
      ],
      subtotal: 75,
      tax: 14,
      discount: 0,
      total: 89,
      status: 'ready',
      paymentStatus: 'paid',
      orderType: 'dine-in',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      orderNumber: 'ORD-003',
      items: [
        {
          id: '4',
          productId: '1',
          product: { id: '1', name: 'Adana Kebap', description: 'Acılı kıyma', price: 150, categoryId: '1', isActive: true, isAvailable: true, sortOrder: 1, createdAt: '', updatedAt: '' },
          quantity: 1,
          unitPrice: 150,
          totalPrice: 150,
        },
      ],
      subtotal: 150,
      tax: 27,
      discount: 0,
      total: 177,
      status: 'pending',
      paymentStatus: 'pending',
      orderType: 'takeaway',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [openOrderDialog, setOpenOrderDialog] = useState(false);

  const handleOrderStatusChange = (orderId: string, status: Order['status']) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status, updatedAt: new Date().toISOString() } : order
    ));
  };

  const handlePaymentStatusChange = (orderId: string, paymentStatus: Order['paymentStatus']) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, paymentStatus, updatedAt: new Date().toISOString() } : order
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'confirmed': return 'info';
      case 'preparing': return 'primary';
      case 'ready': return 'success';
      case 'served': return 'success';
      case 'cancelled': return 'error';
      case 'paid': return 'success';
      case 'refunded': return 'error';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Beklemede';
      case 'confirmed': return 'Onaylandı';
      case 'preparing': return 'Hazırlanıyor';
      case 'ready': return 'Hazır';
      case 'served': return 'Servis Edildi';
      case 'cancelled': return 'İptal Edildi';
      case 'paid': return 'Ödendi';
      case 'refunded': return 'İade Edildi';
      default: return status;
    }
  };

  const getOrderTypeText = (type: string) => {
    switch (type) {
      case 'dine-in': return 'Restoranda';
      case 'takeaway': return 'Paket';
      case 'delivery': return 'Teslimat';
      default: return type;
    }
  };

  const getOrderTypeIcon = (type: string) => {
    switch (type) {
      case 'dine-in': return <TableRestaurant />;
      case 'takeaway': return <LocalShipping />;
      case 'delivery': return <LocalShipping />;
      default: return <ShoppingCart />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Schedule />;
      case 'confirmed': return <CheckCircle />;
      case 'preparing': return <Kitchen />;
      case 'ready': return <Receipt />;
      case 'served': return <CheckCircle />;
      case 'cancelled': return <Cancel />;
      default: return <ShoppingCart />;
    }
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setOpenOrderDialog(true);
  };

  const handleCloseOrderDialog = () => {
    setOpenOrderDialog(false);
    setSelectedOrder(null);
  };

  const steps = ['Beklemede', 'Onaylandı', 'Hazırlanıyor', 'Hazır', 'Servis Edildi'];

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'pending': return 0;
      case 'confirmed': return 1;
      case 'preparing': return 2;
      case 'ready': return 3;
      case 'served': return 4;
      case 'cancelled': return -1;
      default: return 0;
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Sipariş Yönetimi
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Chip label={`Toplam: ${orders.length}`} color="primary" />
          <Chip label={`Bekleyen: ${orders.filter(o => o.status === 'pending').length}`} color="warning" />
          <Chip label={`Hazırlanan: ${orders.filter(o => o.status === 'preparing').length}`} color="info" />
          <Chip label={`Hazır: ${orders.filter(o => o.status === 'ready').length}`} color="success" />
        </Box>
      </Box>

      {/* Sipariş Listesi */}
      <Grid container spacing={3}>
        {orders.map((order) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={order.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    {getOrderTypeIcon(order.orderType)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" gutterBottom>
                      {order.orderNumber}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Chip
                        label={getOrderTypeText(order.orderType)}
                        size="small"
                        variant="outlined"
                      />
                      <Chip
                        label={getStatusText(order.status)}
                        size="small"
                        color={getStatusColor(order.status) as any}
                      />
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {order.table ? `Masa: ${order.table.number}` : 'Paket/Teslimat'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {order.items.length} ürün
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {new Date(order.createdAt).toLocaleString('tr-TR')}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AttachMoney sx={{ fontSize: 16, mr: 0.5 }} />
                  <Typography variant="h6" color="primary">
                    ₺{order.total}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Chip
                    label={getStatusText(order.paymentStatus)}
                    size="small"
                    color={getStatusColor(order.paymentStatus) as any}
                    variant="outlined"
                  />
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => handleViewOrder(order)}
                      color="primary"
                    >
                      <Restaurant />
                    </IconButton>
                  </Box>
                </Box>

                {/* Sipariş Durumu Stepper */}
                {order.status !== 'cancelled' && (
                  <Box sx={{ mt: 2 }}>
                    <Stepper activeStep={getStepIndex(order.status)} alternativeLabel>
                      {steps.map((label) => (
                        <Step key={label}>
                          <StepLabel>{label}</StepLabel>
                        </Step>
                      ))}
                    </Stepper>
                  </Box>
                )}

                {/* Hızlı Aksiyonlar */}
                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  {order.status === 'pending' && (
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      onClick={() => handleOrderStatusChange(order.id, 'confirmed')}
                    >
                      Onayla
                    </Button>
                  )}
                  {order.status === 'confirmed' && (
                    <Button
                      size="small"
                      variant="contained"
                      color="info"
                      onClick={() => handleOrderStatusChange(order.id, 'preparing')}
                    >
                      Hazırla
                    </Button>
                  )}
                  {order.status === 'preparing' && (
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      onClick={() => handleOrderStatusChange(order.id, 'ready')}
                    >
                      Hazır
                    </Button>
                  )}
                  {order.status === 'ready' && (
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      onClick={() => handleOrderStatusChange(order.id, 'served')}
                    >
                      Servis Et
                    </Button>
                  )}
                  {order.paymentStatus === 'pending' && (
                    <Button
                      size="small"
                      variant="outlined"
                      color="success"
                      onClick={() => handlePaymentStatusChange(order.id, 'paid')}
                    >
                      Ödendi
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Sipariş Detay Dialog */}
      <Dialog open={openOrderDialog} onClose={handleCloseOrderDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          Sipariş Detayları - {selectedOrder?.orderNumber}
        </DialogTitle>
        <DialogContent>
          {selectedOrder && (
            <Box>
              {/* Sipariş Bilgileri */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Sipariş Numarası
                  </Typography>
                  <Typography variant="body1">
                    {selectedOrder.orderNumber}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Sipariş Türü
                  </Typography>
                  <Typography variant="body1">
                    {getOrderTypeText(selectedOrder.orderType)}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Masa
                  </Typography>
                  <Typography variant="body1">
                    {selectedOrder.table ? selectedOrder.table.number : 'Paket/Teslimat'}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Tarih
                  </Typography>
                  <Typography variant="body1">
                    {new Date(selectedOrder.createdAt).toLocaleString('tr-TR')}
                  </Typography>
                </Grid>
              </Grid>

              {/* Sipariş Ürünleri */}
              <Typography variant="h6" gutterBottom>
                Sipariş İçeriği
              </Typography>
              <List>
                {selectedOrder.items.map((item, index) => (
                  <React.Fragment key={item.id}>
                    <ListItem>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="body1">
                              {item.product?.name}
                            </Typography>
                            <Typography variant="body1" color="primary">
                              ₺{item.totalPrice}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Adet: {item.quantity} x ₺{item.unitPrice}
                            </Typography>
                            {item.specialInstructions && (
                              <Typography variant="body2" color="text.secondary">
                                Not: {item.specialInstructions}
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < selectedOrder.items.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>

              {/* Toplam */}
              <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Ara Toplam:</Typography>
                  <Typography variant="body2">₺{selectedOrder.subtotal}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">KDV:</Typography>
                  <Typography variant="body2">₺{selectedOrder.tax}</Typography>
                </Box>
                {selectedOrder.discount > 0 && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">İndirim:</Typography>
                    <Typography variant="body2" color="success.main">-₺{selectedOrder.discount}</Typography>
                  </Box>
                )}
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6">Toplam:</Typography>
                  <Typography variant="h6" color="primary">₺{selectedOrder.total}</Typography>
                </Box>
              </Box>

              {/* Notlar */}
              {selectedOrder.notes && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Sipariş Notları
                  </Typography>
                  <Typography variant="body1">
                    {selectedOrder.notes}
                  </Typography>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseOrderDialog}>Kapat</Button>
          {selectedOrder?.status === 'pending' && (
            <Button
              variant="contained"
              onClick={() => {
                handleOrderStatusChange(selectedOrder.id, 'confirmed');
                handleCloseOrderDialog();
              }}
            >
              Onayla
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OrderManagement;
