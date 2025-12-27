import React, { useState } from 'react';
import OrderDetailsPanel from './components/OrderDetailsPanel';
import EmptyState from './components/EmptyState';
import { MOCK_ORDERS } from './constants';

function App() {
    const [selectedOrder, setSelectedOrder] = useState(MOCK_ORDERS[0]); // Select first for dev

    const getOrderWorkflow = `graph TD; A-->B;`;

    return (
        <div style={{ padding: 20, background: '#0f172a', minHeight: '100vh', color: 'white' }}>
            <h1>Details App Remote</h1>
            <div style={{ marginTop: 20 }}>
                <EmptyState />
            </div>
            <div style={{ marginTop: 20 }}>
                {selectedOrder && (
                    <OrderDetailsPanel
                        selectedOrder={selectedOrder}
                        setSelectedOrder={setSelectedOrder}
                        getOrderWorkflow={getOrderWorkflow}
                        monthName="December 2025"
                    />
                )}
            </div>
        </div>
    );
}

export default App;
