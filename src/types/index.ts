// Kullanıcı tipleri
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  avatar?: string;
  createdAt: string;
  lastLogin?: string;
}

// Menü ve ürün tipleri
export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  category?: Category;
  image?: string;
  isActive: boolean;
  isAvailable: boolean;
  ingredients?: string[];
  allergens?: string[];
  preparationTime?: number; // dakika
  calories?: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

// Masa tipleri
export interface Table {
  id: string;
  number: string;
  capacity: number;
  type: 'indoor' | 'outdoor' | 'window';
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
  position: {
    x: number;
    y: number;
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Rezervasyon tipleri
export interface Reservation {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  tableId: string;
  table?: Table;
  date: string;
  time: string;
  duration: number; // dakika
  partySize: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  specialRequests?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Sipariş tipleri
export interface OrderItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  tableId?: string;
  table?: Table;
  customerId?: string;
  customer?: Customer;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod?: 'cash' | 'card' | 'mobile';
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  servedAt?: string;
}

// Müşteri tipleri
export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  address?: string;
  loyaltyPoints: number;
  totalOrders: number;
  totalSpent: number;
  lastVisit?: string;
  preferences?: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Değerlendirme tipleri
export interface Review {
  id: string;
  customerId: string;
  customer?: Customer;
  orderId?: string;
  order?: Order;
  rating: number; // 1-5
  comment?: string;
  categories: {
    food: number;
    service: number;
    ambiance: number;
    value: number;
  };
  isVerified: boolean;
  response?: string;
  responseDate?: string;
  createdAt: string;
}

// Ödeme tipleri
export interface Payment {
  id: string;
  orderId: string;
  order?: Order;
  amount: number;
  method: 'cash' | 'card' | 'mobile';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId?: string;
  processedAt?: string;
  createdAt: string;
}

// Rapor tipleri
export interface SalesReport {
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  startDate: string;
  endDate: string;
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  topProducts: Array<{
    productId: string;
    productName: string;
    quantity: number;
    revenue: number;
  }>;
  revenueByCategory: Array<{
    categoryId: string;
    categoryName: string;
    revenue: number;
    percentage: number;
  }>;
  revenueByHour: Array<{
    hour: number;
    revenue: number;
    orders: number;
  }>;
}

// Bildirim tipleri
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

// Dashboard istatistikleri
export interface DashboardStats {
  todayRevenue: number;
  todayOrders: number;
  activeTables: number;
  pendingOrders: number;
  averageOrderValue: number;
  customerSatisfaction: number;
  topSellingProducts: Array<{
    productId: string;
    productName: string;
    quantity: number;
  }>;
  recentOrders: Order[];
  recentReviews: Review[];
}

// API Response tipleri
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form tipleri
export interface LoginForm {
  email: string;
  password: string;
}

export interface ProductForm {
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image?: File;
  isActive: boolean;
  isAvailable: boolean;
  ingredients?: string[];
  allergens?: string[];
  preparationTime?: number;
  calories?: number;
}

export interface TableForm {
  number: string;
  capacity: number;
  type: 'indoor' | 'outdoor' | 'window';
  position: {
    x: number;
    y: number;
  };
  isActive: boolean;
}

export interface ReservationForm {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  tableId: string;
  date: string;
  time: string;
  duration: number;
  partySize: number;
  specialRequests?: string;
  notes?: string;
}
