import React from 'react';
import '../index.css';
import { Paper, Grid, Typography, useTheme } from '@mui/material';
import { MOCK_ORDERS } from '../constants';

const StatsPanel = () => {
    const theme = useTheme();

    return (
        <Paper
            elevation={3}
            sx={{
                p: 2,
                borderRadius: 4,
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.8)'}`,
            }}
        >
            <Grid container divider sx={{ '& .MuiGrid-item': { borderColor: theme.palette.mode === 'dark' ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.8)' } }}>
                <Grid item xs={4} sx={{ textAlign: 'center', borderRight: 1, borderColor: 'inherit' }}>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: theme.palette.text.primary, mb: 0.5 }}>
                        {MOCK_ORDERS.length}
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: theme.palette.text.secondary, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Total Orders
                    </Typography>
                </Grid>
                <Grid item xs={4} sx={{ textAlign: 'center', borderRight: 1, borderColor: 'inherit' }}>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: '#4ade80', mb: 0.5 }}>
                        {MOCK_ORDERS.filter(o => o.status === 'delivered').length}
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: theme.palette.text.secondary, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Delivered
                    </Typography>
                </Grid>
                <Grid item xs={4} sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: '#818cf8', mb: 0.5 }}>
                        ₹{(MOCK_ORDERS.reduce((sum, o) => sum + o.amount, 0) / 1000).toFixed(1)}k
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: theme.palette.text.secondary, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Total Spent
                    </Typography>
                </Grid>
            </Grid>
        </Paper>
    );
};

export default StatsPanel;
