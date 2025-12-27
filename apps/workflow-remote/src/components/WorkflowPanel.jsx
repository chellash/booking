
import React from 'react';
import Mermaid from './Mermaid';
import { Box, Typography } from '@mui/material';

const WorkflowPanel = ({ selectedOrder, theme, chartDefinition }) => {
    // If chartDefinition is passed, use it. Otherwise, return empty or fallback.
    // We can also keep selectedOrder if we want to display other info, but the requirement was to make it generic.
    // The previous logic generated `chart` which is now `chartDefinition`.

    const chart = chartDefinition || '';

    return (
        <React.Fragment>
            <Typography variant="h6" sx={{ fontWeight: 900, mb: 4, color: theme?.palette?.text?.primary || '#fff', display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: theme?.palette?.primary?.main || '#6366f1', display: 'inline-block' }} />
                Live Workflow Tracking
            </Typography>
            <div className="flex-grow flex items-center justify-center bg-slate-900/20 rounded-2xl border border-slate-700/30 p-4">
                <Mermaid chart={chart} />
            </div>
        </React.Fragment>
    );
};

export default WorkflowPanel;
