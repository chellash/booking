import React from 'react';
import '../index.css';
import { Paper, Box, Typography, IconButton, Button, useTheme } from '@mui/material';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PLATFORMS } from '../constants';

const CalendarPanel = ({ monthName, currentDate, setCurrentDate, days, getOrdersForDate, setSelectedOrder }) => {
    const theme = useTheme();

    return (
        <Paper
            elevation={3}
            sx={{
                p: 2,
                borderRadius: 4,
                backgroundColor: theme.palette.mode === 'dark'
                    ? 'rgba(30, 41, 59, 0.6)'
                    : 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(71, 85, 105, 0.3)' : 'rgba(226, 232, 240, 0.8)'}`,
            }}
        >
            {/* Calendar Header */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ color: theme.palette.text.primary, fontWeight: 900 }}>
                    {monthName}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton
                        onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
                        sx={{
                            backgroundColor: theme.palette.mode === 'dark'
                                ? 'rgba(30, 41, 59, 0.5)'
                                : 'rgba(241, 245, 249, 0.8)',
                            color: theme.palette.text.primary,
                            '&:hover': {
                                backgroundColor: theme.palette.mode === 'dark'
                                    ? 'rgba(51, 65, 85, 0.5)'
                                    : 'rgba(226, 232, 240, 0.9)',
                            },
                        }}
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </IconButton>
                    <Button
                        onClick={() => setCurrentDate(new Date())}
                        variant="contained"
                        sx={{
                            backgroundColor: 'rgba(99, 102, 241, 0.2)',
                            color: theme.palette.primary.main,
                            fontWeight: 700,
                            fontSize: '0.875rem',
                            borderRadius: '12px',
                            '&:hover': {
                                backgroundColor: 'rgba(99, 102, 241, 0.3)',
                            },
                        }}
                    >
                        Today
                    </Button>
                    <IconButton
                        onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
                        sx={{
                            backgroundColor: theme.palette.mode === 'dark'
                                ? 'rgba(30, 41, 59, 0.5)'
                                : 'rgba(241, 245, 249, 0.8)',
                            color: theme.palette.text.primary,
                            '&:hover': {
                                backgroundColor: theme.palette.mode === 'dark'
                                    ? 'rgba(51, 65, 85, 0.5)'
                                    : 'rgba(226, 232, 240, 0.9)',
                            },
                        }}
                    >
                        <ChevronRight className="w-5 h-5" />
                    </IconButton>
                </Box>
            </Box>

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-2 mb-3">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-xs font-black text-slate-500 uppercase tracking-wider">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
                {days.map((date, index) => {
                    const orders = date ? getOrdersForDate(date) : [];
                    const isToday = date &&
                        date.getDate() === new Date().getDate() &&
                        date.getMonth() === new Date().getMonth() &&
                        date.getFullYear() === new Date().getFullYear();

                    return (
                        <div
                            key={index}
                            className={`min-h-[100px] p-2 rounded-xl border transition-all ${!date
                                ? 'bg-transparent border-transparent'
                                : isToday
                                    ? 'bg-indigo-500/10 border-indigo-500/50 ring-2 ring-indigo-500/30'
                                    : orders.length > 0
                                        ? 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50 cursor-pointer'
                                        : 'bg-slate-900/20 border-slate-800/30'
                                }`}
                        >
                            {date && (
                                <>
                                    <div className={`text-sm font-bold mb-2 ${isToday ? 'text-indigo-400' : 'text-slate-400'}`}>
                                        {date.getDate()}
                                    </div>
                                    <div className="space-y-1">
                                        {orders.slice(0, 2).map(order => {
                                            const platform = PLATFORMS[order.platform];
                                            const Icon = platform.icon;
                                            return (
                                                <button
                                                    key={order.id}
                                                    onClick={() => setSelectedOrder(order)}
                                                    className="w-full text-left p-1.5 rounded-lg bg-slate-900/50 hover:bg-slate-800/80 transition-all group"
                                                    style={{ borderLeft: `3px solid ${platform.color}` }}
                                                >
                                                    <div className="flex items-center gap-1.5">
                                                        <Icon className="w-3 h-3 flex-shrink-0" style={{ color: platform.color }} />
                                                        <span className="text-[10px] font-bold text-slate-300 truncate group-hover:text-white">
                                                            {order.title.substring(0, 15)}...
                                                        </span>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                        {orders.length > 2 && (
                                            <div className="text-[9px] font-bold text-slate-500 text-center">
                                                +{orders.length - 2} more
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </Paper>
    );
};

export default CalendarPanel;
