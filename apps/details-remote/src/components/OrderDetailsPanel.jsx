import React, { Suspense, useMemo } from 'react';
import { Paper, Typography, Button, Grid, IconButton, Chip, Box, useTheme } from '@mui/material';
import { ChevronLeft, Calendar, X, Package, Download, Share2, ExternalLink } from 'lucide-react';
import { PLATFORMS, ORDER_STATUS, MOCK_ORDERS } from '../constants';
import { getWorkflowDefinition } from '../utils/workflowGenerator';

const WorkflowPanel = React.lazy(() => import('workflow_app/WorkflowPanel'));

const OrderDetailsPanel = ({ selectedOrder, setSelectedOrder, monthName }) => {
    const theme = useTheme();

    // Generate Mermaid workflow for selected order
    const chartDefinition = useMemo(() => {
        return getWorkflowDefinition(selectedOrder);
    }, [selectedOrder]);

    return (
        <>
            {/* Collapsed Calendar Summary Bar */}
            <Paper
                elevation={3}
                sx={{
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.8)'}`,
                }}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Calendar className="w-5 h-5 text-indigo-400" />
                        <div>
                            <Typography variant="body2" sx={{ fontWeight: 900, color: theme.palette.text.primary }}>
                                {monthName}
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: theme.palette.text.secondary }}>
                                {MOCK_ORDERS.length} orders • {MOCK_ORDERS.filter(o => o.status === 'delivered').length} delivered
                            </Typography>
                        </div>
                    </div>
                    <Button
                        onClick={() => setSelectedOrder(null)}
                        startIcon={<ChevronLeft className="w-4 h-4" />}
                        sx={{
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.5)' : 'rgba(226, 232, 240, 0.8)',
                            color: theme.palette.text.primary,
                            fontWeight: 700,
                            '&:hover': {
                                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(51, 65, 85, 0.5)' : 'rgba(203, 213, 225, 0.8)',
                            }
                        }}
                    >
                        Back to Calendar
                    </Button>
                </div>
            </Paper>

            {/* Order Detail View - Side by Side Layout */}
            <Grid container spacing={3}>
                {/* Left Column: Order Details */}
                <Grid item xs={12} md={6}>
                    <Paper
                        elevation={3}
                        sx={{
                            p: 3,
                            borderRadius: 4,
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(20px)',
                            border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.8)'}`,
                            height: '100%'
                        }}
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-start gap-4">
                                {(() => {
                                    const platform = PLATFORMS[selectedOrder.platform];
                                    const Icon = platform.icon;
                                    return (
                                        <div
                                            className="w-16 h-16 rounded-2xl flex items-center justify-center transform transition-transform hover:scale-105"
                                            style={{ backgroundColor: platform.color + '20' }}
                                        >
                                            <Icon className="w-8 h-8" style={{ color: platform.color }} />
                                        </div>
                                    );
                                })()}
                                <div>
                                    <Typography variant="caption" sx={{ fontWeight: 700, color: theme.palette.text.secondary, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', mb: 0.5 }}>
                                        {PLATFORMS[selectedOrder.platform].name}
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 900, color: theme.palette.text.primary, mb: 1.5, lineHeight: 1.2 }}>
                                        {selectedOrder.title}
                                    </Typography>

                                    {(() => {
                                        const status = ORDER_STATUS[selectedOrder.status];
                                        const StatusIcon = status.icon;
                                        return (
                                            <Chip
                                                icon={<StatusIcon className="w-4 h-4" />}
                                                label={status.label}
                                                sx={{
                                                    backgroundColor: `${status.color === 'amber' ? '#f59e0b20' : status.color === 'green' ? '#10b98120' : status.color === 'blue' ? '#3b82f620' : status.color === 'indigo' ? '#6366f120' : '#ef444420'}`,
                                                    color: status.color === 'amber' ? '#f59e0b' : status.color === 'green' ? '#10b981' : status.color === 'blue' ? '#3b82f6' : status.color === 'indigo' ? '#6366f1' : '#ef4444',
                                                    fontWeight: 700,
                                                    border: '1px solid',
                                                    borderColor: `${status.color === 'amber' ? '#f59e0b40' : status.color === 'green' ? '#10b98140' : status.color === 'blue' ? '#3b82f640' : status.color === 'indigo' ? '#6366f140' : '#ef444440'}`
                                                }}
                                            />
                                        );
                                    })()}
                                </div>
                            </div>
                            <IconButton
                                onClick={() => setSelectedOrder(null)}
                                sx={{
                                    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.5)' : 'rgba(226, 232, 240, 0.8)',
                                    '&:hover': { backgroundColor: theme.palette.mode === 'dark' ? 'rgba(51, 65, 85, 0.5)' : 'rgba(203, 213, 225, 0.8)' }
                                }}
                            >
                                <X className="w-5 h-5" style={{ color: theme.palette.text.secondary }} />
                            </IconButton>
                        </div>

                        {/* Order Info Grid */}
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: theme.palette.text.primary, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Package className="w-5 h-5 text-indigo-400" />
                            Order Details
                        </Typography>

                        <div className="grid grid-cols-2 gap-2 mb-6">
                            {[
                                { label: 'Order ID', value: selectedOrder.id, isMono: true },
                                { label: 'Amount', value: `₹${selectedOrder.amount.toLocaleString()}`, isHighlight: true },
                                { label: 'Date', value: selectedOrder.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), fullWidth: true },
                                ...(selectedOrder.trackingId ? [{ label: 'Tracking ID', value: selectedOrder.trackingId, isMono: true, fullWidth: true }] : []),
                                ...(selectedOrder.deliveryAddress ? [{ label: 'Delivery To', value: selectedOrder.deliveryAddress, fullWidth: true }] : []),
                                ...(selectedOrder.pnr ? [{ label: 'PNR', value: selectedOrder.pnr, isMono: true }] : []),
                                ...(selectedOrder.passengers ? [{ label: 'Passengers', value: selectedOrder.passengers }] : []),
                                ...(selectedOrder.showTime ? [{ label: 'Show Time', value: selectedOrder.showTime }] : []),
                                ...(selectedOrder.phoneNumber ? [{ label: 'Phone', value: selectedOrder.phoneNumber, isMono: true }] : []),
                            ].map((item, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        p: 1,
                                        borderRadius: 3,
                                        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(15, 23, 42, 0.4)' : 'rgba(241, 245, 249, 0.6)',
                                        border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(51, 65, 85, 0.3)' : 'rgba(203, 213, 225, 0.5)'}`,
                                        gridColumn: item.fullWidth ? 'span 2' : 'span 1'
                                    }}
                                >
                                    <Typography variant="caption" sx={{ fontWeight: 700, color: theme.palette.text.secondary, textTransform: 'uppercase', mb: 0.25, display: 'block', fontSize: '0.7rem' }}>
                                        {item.label}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 700,
                                            color: item.isHighlight ? theme.palette.primary.main : theme.palette.text.primary,
                                            fontFamily: item.isMono ? 'monospace' : 'inherit',
                                            fontSize: '0.9rem'
                                        }}
                                    >
                                        {item.value}
                                    </Typography>
                                </Box>
                            ))}
                        </div>

                        {/* Actions */}
                        <Typography variant="subtitle2" sx={{ fontWeight: 900, color: theme.palette.text.secondary, mb: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Quick Actions
                        </Typography>
                        <div className="flex gap-2">
                            {['Download', 'Share', 'View'].map((action, i) => (
                                <Button
                                    key={i}
                                    variant="outlined"
                                    sx={{
                                        flex: 1,
                                        p: 1.5,
                                        borderRadius: 3,
                                        borderColor: theme.palette.mode === 'dark' ? 'rgba(51, 65, 85, 0.5)' : 'rgba(203, 213, 225, 0.8)',
                                        color: theme.palette.text.secondary,
                                        display: 'flex',
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 1,
                                        textTransform: 'none',
                                        '&:hover': {
                                            borderColor: theme.palette.primary.main,
                                            color: theme.palette.primary.main,
                                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)'
                                        }
                                    }}
                                >
                                    {action === 'Download' && <Download className="w-5 h-5" />}
                                    {action === 'Share' && <Share2 className="w-5 h-5" />}
                                    {action === 'View' && <ExternalLink className="w-5 h-5" />}
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{action}</Typography>
                                </Button>
                            ))}
                        </div>
                    </Paper>
                </Grid>

                {/* Right Column: Workflow Chart */}
                <Grid item xs={12} md={6}>
                    <Paper
                        elevation={3}
                        sx={{
                            p: 3,
                            borderRadius: 4,
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(20px)',
                            border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.8)'}`,
                            height: '100%',
                            minHeight: 500,
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        <Suspense fallback={<div>Loading Workflow...</div>}>
                            <WorkflowPanel selectedOrder={selectedOrder} theme={theme} chartDefinition={chartDefinition} />
                        </Suspense>
                    </Paper>
                </Grid>
            </Grid>
        </>
    );
};

export default OrderDetailsPanel;


