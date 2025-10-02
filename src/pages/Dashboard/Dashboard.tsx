import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
} from '@mui/material';
import {
  TrendingUp,
  ShoppingCart,
  TableRestaurant,
  Star,
  AttachMoney,
  Restaurant,
  Schedule,
} from '@mui/icons-material';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

// Chart.js kayıt
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard: React.FC = () => {
  // Mock veriler
  const stats = {
    todayRevenue: 12500,
    todayOrders: 45,
    activeTables: 12,
    pendingOrders: 8,
    averageOrderValue: 278,
    customerSatisfaction: 4.6,
  };

  const topProducts = [
    { name: 'Adana Kebap', quantity: 23, revenue: 3450 },
    { name: 'Lahmacun', quantity: 18, revenue: 1800 },
    { name: 'Çorba', quantity: 15, revenue: 750 },
    { name: 'Ayran', quantity: 32, revenue: 640 },
    { name: 'Baklava', quantity: 12, revenue: 600 },
  ];

  const recentOrders = [
    { id: '1', table: 'Masa 5', total: 125, status: 'Hazırlanıyor', time: '14:30' },
    { id: '2', table: 'Masa 12', total: 89, status: 'Hazır', time: '14:25' },
    { id: '3', table: 'Paket', total: 156, status: 'Teslim Edildi', time: '14:20' },
    { id: '4', table: 'Masa 8', total: 203, status: 'Hazırlanıyor', time: '14:15' },
  ];

  // Satış grafiği verileri
  const salesData = {
    labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
    datasets: [
      {
        label: 'Günlük Satış (₺)',
        data: [8500, 9200, 7800, 11200, 13500, 15800, 12500],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  // Kategori dağılımı
  const categoryData = {
    labels: ['Yemekler', 'İçecekler', 'Tatlılar', 'Atıştırmalıklar'],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: ['#8B5CF6', '#10B981', '#F59E0B', '#EF4444'],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    trend?: number;
  }> = ({ title, value, icon, color, trend }) => (
    <Card sx={{ height: '100%', minHeight: '140px' }}>
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography color="text.secondary" gutterBottom variant="body2" sx={{ mb: 1, fontSize: '0.875rem' }}>
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 700, mb: 1, fontSize: '1.75rem' }}>
              {value}
            </Typography>
          </Box>
          <Avatar sx={{ bgcolor: color, width: 60, height: 60, ml: 2, flexShrink: 0 }}>
            {icon}
          </Avatar>
        </Box>
        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            <TrendingUp sx={{ fontSize: 18, color: '#10B981', mr: 0.5 }} />
            <Typography variant="body2" color="#10B981" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
              +{trend}%
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ width: '100%', maxWidth: '100%' }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Dashboard
      </Typography>

      {/* İstatistik Kartları */}
      <Box sx={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: 2, 
        mb: 4,
        width: '100%',
        '& > *': {
          flex: '1 1 280px',
          minWidth: '280px',
        }
      }}>
        <StatCard
          title="Bugünkü Gelir"
          value={`₺${stats.todayRevenue.toLocaleString()}`}
          icon={<AttachMoney />}
          color="#8B5CF6"
          trend={12}
        />
        <StatCard
          title="Bugünkü Sipariş"
          value={stats.todayOrders}
          icon={<ShoppingCart />}
          color="#10B981"
          trend={8}
        />
        <StatCard
          title="Aktif Masa"
          value={stats.activeTables}
          icon={<TableRestaurant />}
          color="#3B82F6"
        />
        <StatCard
          title="Bekleyen Sipariş"
          value={stats.pendingOrders}
          icon={<Schedule />}
          color="#F59E0B"
        />
        <StatCard
          title="Ortalama Sipariş"
          value={`₺${stats.averageOrderValue}`}
          icon={<Restaurant />}
          color="#EF4444"
        />
        <StatCard
          title="Müşteri Memnuniyeti"
          value={stats.customerSatisfaction}
          icon={<Star />}
          color="#8B5CF6"
        />
      </Box>

      {/* Grafikler */}
      <Box sx={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: 3, 
        mb: 4,
        width: '100%',
        '& > *:first-of-type': {
          flex: '2 1 400px',
          minWidth: '400px',
        },
        '& > *:last-of-type': {
          flex: '1 1 300px',
          minWidth: '300px',
        }
      }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Haftalık Satış Trendi
            </Typography>
            <Box sx={{ height: 300 }}>
              <Line data={salesData} options={chartOptions} />
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Kategori Dağılımı
            </Typography>
            <Box sx={{ height: 300 }}>
              <Doughnut data={categoryData} options={doughnutOptions} />
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Alt Bölümler */}
      <Box sx={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: 3, 
        mb: 4,
        width: '100%',
        '& > *': {
          flex: '1 1 400px',
          minWidth: '400px',
        }
      }}>
        {/* En Çok Satan Ürünler */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              En Çok Satan Ürünler
            </Typography>
            <List>
              {topProducts.map((product, index) => (
                <React.Fragment key={product.name}>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#8B5CF6' }}>
                        {index + 1}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={product.name}
                      secondary={`${product.quantity} adet - ₺${product.revenue}`}
                    />
                  </ListItem>
                  {index < topProducts.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </CardContent>
        </Card>

        {/* Son Siparişler */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Son Siparişler
            </Typography>
            <List>
              {recentOrders.map((order, index) => (
                <React.Fragment key={order.id}>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#10B981' }}>
                        <ShoppingCart />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${order.table} - ₺${order.total}`}
                      secondary={order.time}
                    />
                    <Chip
                      label={order.status}
                      size="small"
                      color={
                        order.status === 'Hazır' ? 'success' :
                        order.status === 'Hazırlanıyor' ? 'warning' : 'default'
                      }
                    />
                  </ListItem>
                  {index < recentOrders.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Dashboard;
