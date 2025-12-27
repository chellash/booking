import React, { useState } from 'react';
import Header from './components/Header';
import CalendarPanel from './components/CalendarPanel';
import StatsPanel from './components/StatsPanel';
import { MOCK_ORDERS } from './constants';

function App() {
    const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1));
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPlatforms, setSelectedPlatforms] = useState([]);

    // Minimal placeholder implementation for dev view
    const getOrdersForDate = () => [];
    const setSelectedOrder = () => { };
    const togglePlatform = () => { };

    return (
        <div style={{ padding: 20, background: '#0f172a', minHeight: '100vh', color: 'white' }}>
            <h1>Calendar App Remote</h1>
            <Header
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedPlatforms={selectedPlatforms}
                togglePlatform={togglePlatform}
            />
            <div style={{ marginTop: 20 }}>
                <CalendarPanel
                    monthName="December 2025"
                    currentDate={currentDate}
                    setCurrentDate={setCurrentDate}
                    days={[]}
                    getOrdersForDate={getOrdersForDate}
                    setSelectedOrder={setSelectedOrder}
                />
            </div>
            <div style={{ marginTop: 20 }}>
                <StatsPanel />
            </div>
        </div>
    );
}

export default App;
