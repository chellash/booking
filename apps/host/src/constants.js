import {
    Calendar, Package, ShoppingCart, Plane, Film, Heart, CreditCard,
    ChevronLeft, ChevronRight, Clock, MapPin, User, Phone, Mail,
    CheckCircle, XCircle, Truck, Box as BoxIcon, AlertCircle, ChevronDown,
    X, ExternalLink, Download, Share2, Filter, Search
} from 'lucide-react';

// Platform configurations
export const PLATFORMS = {
    paytm: {
        id: 'paytm',
        name: 'Paytm',
        icon: CreditCard,
        color: '#00BAF2',
        category: 'Payments & Shopping'
    },
    amazon: {
        id: 'amazon',
        name: 'Amazon',
        icon: ShoppingCart,
        color: '#FF9900',
        category: 'E-Commerce'
    },
    flipkart: {
        id: 'flipkart',
        name: 'Flipkart',
        icon: Package,
        color: '#2874F0',
        category: 'E-Commerce'
    },
    cleartrip: {
        id: 'cleartrip',
        name: 'Cleartrip',
        icon: Plane,
        color: '#F15B22',
        category: 'Travel'
    },
    pvr: {
        id: 'pvr',
        name: 'PVR Cinemas',
        icon: Film,
        color: '#ED1C24',
        category: 'Entertainment'
    },
    practo: {
        id: 'practo',
        name: 'Practo',
        icon: Heart,
        color: '#1B9CFC',
        category: 'Healthcare'
    }
};

// Order status configurations
export const ORDER_STATUS = {
    pending: { label: 'Pending', color: 'amber', icon: Clock },
    confirmed: { label: 'Confirmed', color: 'blue', icon: CheckCircle },
    processing: { label: 'Processing', color: 'indigo', icon: BoxIcon },
    shipped: { label: 'Shipped', color: 'purple', icon: Truck },
    delivered: { label: 'Delivered', color: 'green', icon: CheckCircle },
    cancelled: { label: 'Cancelled', color: 'red', icon: XCircle },
    failed: { label: 'Failed', color: 'red', icon: AlertCircle }
};

// Mock order data
export const MOCK_ORDERS = [
    {
        id: 'AMZ-2025-001',
        platform: 'amazon',
        title: 'Sony WH-1000XM5 Wireless Headphones',
        amount: 29990,
        date: new Date(2025, 11, 15),
        status: 'delivered',
        items: 1,
        trackingId: 'TRK123456789',
        deliveryAddress: 'Bangalore, Karnataka'
    },
    {
        id: 'FKT-2025-002',
        platform: 'flipkart',
        title: 'Samsung Galaxy S24 Ultra',
        amount: 124999,
        date: new Date(2025, 11, 20),
        status: 'shipped',
        items: 1,
        trackingId: 'FKT987654321',
        deliveryAddress: 'Mumbai, Maharashtra'
    },
    {
        id: 'CLT-2025-003',
        platform: 'cleartrip',
        title: 'Flight: BLR → DEL (AI 505)',
        amount: 8500,
        date: new Date(2025, 11, 25),
        status: 'confirmed',
        items: 2,
        pnr: 'ABC123',
        passengers: 'John Doe, Jane Doe'
    },
    {
        id: 'PVR-2025-004',
        platform: 'pvr',
        title: 'Movie: Inception - IMAX',
        amount: 800,
        date: new Date(2025, 11, 22),
        status: 'confirmed',
        items: 2,
        showTime: '7:30 PM',
        seats: 'F12, F13'
    },
    {
        id: 'PRC-2025-005',
        platform: 'practo',
        title: 'Dr. Sharma - Cardiology Consultation',
        amount: 1200,
        date: new Date(2025, 11, 18),
        status: 'confirmed',
        items: 1,
        appointmentTime: '10:00 AM',
        clinic: 'Apollo Hospital'
    },
    {
        id: 'PTM-2025-006',
        platform: 'paytm',
        title: 'Mobile Recharge - Airtel',
        amount: 599,
        date: new Date(2025, 11, 10),
        status: 'delivered',
        items: 1,
        phoneNumber: '+91 98765 43210'
    }
];
