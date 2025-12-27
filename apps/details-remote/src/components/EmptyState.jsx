import React from 'react';
import { Paper, Typography, useTheme } from '@mui/material';
import { Package } from 'lucide-react';

const EmptyState = () => {
    const theme = useTheme();

    return (
        <Paper
            elevation={3}
            sx={{
                p: 6,
                borderRadius: 4,
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.8)'}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                minHeight: 300
            }}
        >
            <Package className="w-24 h-24 mb-6" style={{ color: theme.palette.text.secondary }} />
            <Typography variant="h4" sx={{ fontWeight: 900, mb: 2, color: theme.palette.text.primary }}>
                No Order Selected
            </Typography>
            <Typography variant="h6" sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}>
                Click on any order in the calendar above to view details and workflow
            </Typography>
        </Paper>
    );
};

export default EmptyState;
