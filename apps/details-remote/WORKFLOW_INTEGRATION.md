
# Workflow Micro Frontend Integration

This document outlines how the **Workflow Micro Frontend** is integrated into the **Order Details** application.

## Overview

The workflow visualization is provided by a separate micro frontend (`workflow-remote`) and consumed by the `details-remote` application. This allows for independent development and deployment of the workflow visualization logic.

## Integration Details

### 1. Module Federation Configuration

The `workflow-remote` is exposed as a remote module in `vite.config.js` of the `details-remote` app.

```javascript
// apps/details-remote/vite.config.js
remotes: {
    workflow_app: 'http://localhost:5003/assets/remoteEntry.js'
}
```

### 2. Component Usage

The `WorkflowPanel` component is lazy-loaded from the remote entry.

```javascript
// apps/details-remote/src/components/OrderDetailsPanel.jsx
const WorkflowPanel = React.lazy(() => import('workflow_app/WorkflowPanel'));
```

### 3. Data Flow & Props

The `WorkflowPanel` is designed to be **generic**. It does not contain business logic for specific order types. Instead, the `OrderDetailsPanel` generates the workflow definition and passes it down.

**Props:**

- `selectedOrder` (Object): The order object containing details (used for status highlighting).
- `theme` (Object): The MUI theme object for styling consistency.
- `chartDefinition` (String): The Mermaid.js graph definition string.

**Example Usage:**

```jsx
import { getWorkflowDefinition } from '../utils/workflowGenerator';

// ... inside component ...

// Generating the chart definition using the utility
const chartDefinition = useMemo(() => {
    return getWorkflowDefinition(selectedOrder);
}, [selectedOrder]);

// Rendering the component
<Suspense fallback={<div>Loading Workflow...</div>}>
    <WorkflowPanel 
        selectedOrder={selectedOrder} 
        theme={theme} 
        chartDefinition={chartDefinition} 
    />
</Suspense>
```

### 4. Utility: `workflowGenerator.js`

To keep the `OrderDetailsPanel` clean, the graph generation logic is abstracted into a utility file: `apps/details-remote/src/utils/workflowGenerator.js`.

- **Function**: `getWorkflowDefinition(order)`
- **Purpose**: Returns a styled Mermaid.js graph string based on `order.platform`.
- **Logic**: 
  - Contains specific `graph LR` templates for each platform (Amazon, Cleartrip, etc.).
  - Dynamically injects styling classes to highlight the node corresponding to `order.status`.

## Platform Workflows

The utility currently defines the following workflow structures:

### 1. E-Commerce (Amazon, Flipkart)
Standard retail fulfillment lifecycle.
- **Start**: Order Placed
- **Flow**: Payment Confirmed → Seller Processing → Item Packed → Shipped → Out for Delivery
- **End**: Delivered
- **Exceptions**: Cancelled, Payment Failed

### 2. Travel (Cleartrip)
Flight booking and boarding process.
- **Start**: Search Flight
- **Flow**: Select Flight → Passenger Details → Payment → Booking Confirmed → Ticket Issued → Web Check-in → Boarding Pass
- **End**: Flight Completed
- **Exceptions**: Payment Failed, Cancellation

### 3. Entertainment (PVR)
Movie ticket booking flow.
- **Start**: Select Movie
- **Flow**: Choose Seats → Add F&B → Payment → Booking Confirmed → M-Ticket Generated
- **End**: Show Time
- **Exceptions**: Payment Failed

### 4. Healthcare (Practo)
Doctor appointment lifecycle.
- **Start**: Search Doctor
- **Flow**: Select Slot → Patient Details → Payment → Appointment Confirmed → Reminder Sent → Consultation
- **End**: Prescription
- **Exceptions**: Payment Failed, Rescheduled, Cancelled

### 5. Fintech (Paytm)
Service payment or recharge transaction processing.
- **Start**: Select Service
- **Flow**: Enter Details → Payment → Processing
- **End**: Success
- **Exceptions**: Payment Failed, Transaction Failed

## Architecture Changes

- **Refactoring (Dec 2025)**: The workflow generation logic was moved **from** the `WorkflowPanel` (remote) **to** the `OrderDetailsPanel` (consumer).
- **Reason**: This makes the `WorkflowPanel` a pure presentational component that renders whatever graph it is given, adhering to the principle of "Separation of Concerns". The consumer (`OrderDetailsPanel`) knows about the specific business rules (Amazon vs. Flipkart workflows), while the remote (`WorkflowPanel`) simply handles the rendering.
