import React, { useState, useMemo, Suspense } from 'react';
import { useTheme } from '@mui/material';
import { PLATFORMS, MOCK_ORDERS } from './constants';

const Header = React.lazy(() => import('calendar_app/Header'));
const CalendarPanel = React.lazy(() => import('calendar_app/CalendarPanel'));
const StatsPanel = React.lazy(() => import('calendar_app/StatsPanel'));
const OrderDetailsPanel = React.lazy(() => import('details_app/OrderDetailsPanel'));
const EmptyState = React.lazy(() => import('details_app/EmptyState'));

const App = ({ isDarkMode }) => {
    const theme = useTheme();
    const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1)); // December 2025
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [selectedPlatforms, setSelectedPlatforms] = useState(Object.keys(PLATFORMS));
    const [searchQuery, setSearchQuery] = useState('');

    // Generate calendar days
    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];

        // Add empty cells for days before month starts
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }

        // Add actual days
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day));
        }

        return days;
    };

    // Get orders for a specific date
    const getOrdersForDate = (date) => {
        if (!date) return [];
        return MOCK_ORDERS.filter(order => {
            const orderDate = order.date;
            return orderDate.getDate() === date.getDate() &&
                orderDate.getMonth() === date.getMonth() &&
                orderDate.getFullYear() === date.getFullYear() &&
                selectedPlatforms.includes(order.platform) &&
                (searchQuery === '' ||
                    order.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    order.id.toLowerCase().includes(searchQuery.toLowerCase()));
        });
    };

    const days = getDaysInMonth(currentDate);
    const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

    const togglePlatform = (platformId) => {
        setSelectedPlatforms(prev =>
            prev.includes(platformId)
                ? prev.filter(id => id !== platformId)
                : [...prev, platformId]
        );
    };

    return (
        <div
            className="min-h-screen text-slate-200 p-6"
            style={{
                background: isDarkMode
                    ? 'linear-gradient(to bottom right, #0f172a, #1e293b, #0f172a)'
                    : 'linear-gradient(to bottom right, #f8fafc, #e2e8f0, #f8fafc)',
                color: theme.palette.text.primary
            }}
        >
            <div className="max-w-[1600px] mx-auto">
                <Suspense fallback={<div>Loading Header...</div>}>
                    <Header
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        selectedPlatforms={selectedPlatforms}
                        togglePlatform={togglePlatform}
                    />
                </Suspense>

                <div className="space-y-6">
                    {!selectedOrder ? (
                        <>
                            <Suspense fallback={<div>Loading Calendar...</div>}>
                                <CalendarPanel
                                    monthName={monthName}
                                    currentDate={currentDate}
                                    setCurrentDate={setCurrentDate}
                                    days={days}
                                    getOrdersForDate={getOrdersForDate}
                                    setSelectedOrder={setSelectedOrder}
                                />
                            </Suspense>
                            <Suspense fallback={<div>Loading Stats...</div>}>
                                <StatsPanel />
                            </Suspense>
                            <Suspense fallback={<div>Loading...</div>}>
                                <EmptyState />
                            </Suspense>
                        </>
                    ) : (
                        <Suspense fallback={<div>Loading Details...</div>}>
                            <OrderDetailsPanel
                                selectedOrder={selectedOrder}
                                setSelectedOrder={setSelectedOrder}
                                monthName={monthName}
                            />
                        </Suspense>
                    )}
                </div>
            </div>
        </div>
    );
};

export default App;
