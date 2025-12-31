import React from 'react';
import '../index.css';
import { Box, Typography, TextField, Chip, useTheme } from '@mui/material';
import { Calendar, Search } from 'lucide-react';
import { PLATFORMS } from '../constants';

const Header = ({ searchQuery, setSearchQuery, selectedPlatforms, togglePlatform }) => {
    const theme = useTheme();

    return (
        <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box>
                    <Typography
                        variant="h3"
                        sx={{
                            color: 'white',
                            fontWeight: 900,
                            mb: 1,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2
                        }}
                    >
                        <Calendar className="w-10 h-10 text-indigo-400" />
                        Order Calendar
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#94a3b8', fontWeight: 500 }}>
                        Track all your orders across platforms in one unified view
                    </Typography>
                </Box>

                {/* Search */}
                <TextField
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{
                        width: 320,
                        '& .MuiOutlinedInput-root': {
                            backgroundColor: theme.palette.mode === 'dark'
                                ? 'rgba(15, 23, 42, 0.5)'
                                : 'rgba(255, 255, 255, 0.9)',
                            borderRadius: '16px',
                            color: theme.palette.text.primary,
                            '& fieldset': {
                                borderColor: theme.palette.mode === 'dark'
                                    ? 'rgba(71, 85, 105, 0.5)'
                                    : 'rgba(203, 213, 225, 0.8)',
                            },
                            '&:hover fieldset': {
                                borderColor: theme.palette.primary.main,
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: theme.palette.primary.main,
                            },
                        },
                        '& .MuiInputBase-input::placeholder': {
                            color: theme.palette.text.secondary,
                            opacity: 1,
                        },
                    }}
                    InputProps={{
                        startAdornment: <Search className="w-5 h-5 mr-2" style={{ color: theme.palette.text.secondary }} />,
                    }}
                />
            </Box>

            {/* Platform Filters */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                {Object.values(PLATFORMS).map(platform => {
                    const Icon = platform.icon;
                    const isSelected = selectedPlatforms.includes(platform.id);
                    return (
                        <Chip
                            key={platform.id}
                            icon={<Icon className="w-4 h-4" style={{ color: isSelected ? platform.color : undefined }} />}
                            label={platform.name}
                            onClick={() => togglePlatform(platform.id)}
                            sx={{
                                backgroundColor: isSelected
                                    ? (theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(99, 102, 241, 0.1)')
                                    : (theme.palette.mode === 'dark' ? 'rgba(15, 23, 42, 0.3)' : 'rgba(241, 245, 249, 0.8)'),
                                color: isSelected
                                    ? (theme.palette.mode === 'dark' ? 'white' : theme.palette.text.primary)
                                    : theme.palette.text.secondary,
                                border: isSelected
                                    ? `2px solid ${platform.color}40`
                                    : `1px solid ${theme.palette.mode === 'dark' ? 'rgba(51, 65, 85, 0.3)' : 'rgba(203, 213, 225, 0.5)'}`,
                                fontWeight: 700,
                                fontSize: '0.875rem',
                                '&:hover': {
                                    backgroundColor: isSelected
                                        ? (theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(99, 102, 241, 0.2)')
                                        : (theme.palette.mode === 'dark' ? 'rgba(30, 41, 59, 0.5)' : 'rgba(226, 232, 240, 0.9)'),
                                },
                                transition: 'all 0.2s',
                            }}
                        />
                    );
                })}
            </Box>
        </Box>
    );
};

export default Header;
