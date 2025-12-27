import React from 'react';
import WorkflowPanel from './components/WorkflowPanel';
import { useTheme } from '@mui/material/styles';

function App() {
    const theme = useTheme();
    // Mock workflow string for dev
    const mockWorkflow = `
    graph TD
      A[Start] --> B[Process]
      B --> C[Finish]
  `;

    return (
        <div style={{ padding: 20, background: '#0f172a', minHeight: '100vh', color: 'white' }}>
            <h1>Workflow Remote App</h1>
            <div style={{ marginTop: 20, maxWidth: 600 }}>
                <WorkflowPanel getOrderWorkflow={mockWorkflow} theme={theme} />
            </div>
        </div>
    );
}

export default App;
