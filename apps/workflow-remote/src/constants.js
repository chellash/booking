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
