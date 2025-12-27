
/**
 * Generates a Mermaid.js flowchart definition string based on the order's platform and status.
 * 
 * This utility centralizes the logic for visualizing different order workflows.
 * Each platform (e.g., Amazon, Cleartrip) has a specific graph structure defined here.
 * The current status of the order is used to highlight the active nodes in the graph.
 * 
 * @param {Object} order - The order object.
 * @param {string} order.platform - The platform key (e.g., 'amazon', 'flipkart').
 * @param {string} order.status - The current status of the order (e.g., 'delivered', 'shipped').
 * @returns {string} The Mermaid graph definition string (e.g., "graph LR ..."). Returns empty string if order is null.
 */
export const getWorkflowDefinition = (order) => {
    if (!order) return '';

    const platformKey = order.platform;

    let workflow = '';

    switch (platformKey) {
        case 'amazon':
        case 'flipkart':
            workflow = `
          graph TD
A[Order Placed]--> B[Payment Confirmed]
B--> C[Seller Processing]
C--> D[Item Packed]
D--> E[Shipped]
E--> F[Out for Delivery]
F--> G[Delivered]

C -.-> H[Cancelled]
B -.-> I[Payment Failed]
            
            classDef default fill:#1e293b, stroke:#334155, color:#94a3b8;
            classDef active fill:#6366f1, stroke:#818cf8, color: #fff, stroke-width: 3px;
            classDef success fill:#10b981, stroke:#34d399, color: #fff, stroke-width: 2px;
            classDef error fill: #ef4444, stroke: #f87171, color: #fff, stroke-width: 2px;

class ${order.status === 'delivered' ? 'G' : order.status === 'shipped' ? 'E' : order.status === 'processing' ? 'C' : 'B'} active;
            ${order.status === 'delivered' ? 'class G success;' : ''}
            ${order.status === 'cancelled' ? 'class H error;' : ''}
`;
            break;

        case 'cleartrip':
            workflow = `
          graph TD
A[Search Flight]--> B[Select Flight]
B--> C[Passenger Details]
C--> D[Payment]
D--> E[Booking Confirmed]
E--> F[E - Ticket Issued]
F--> G[Web Check -in]
G--> H[Boarding Pass]
H--> I[Flight Completed]

D -.-> J[Payment Failed]
E -.-> K[Cancellation]
            
            classDef default fill:#1e293b, stroke:#334155, color:#94a3b8;
            classDef active fill:#6366f1, stroke:#818cf8, color: #fff, stroke-width: 3px;
            classDef success fill:#10b981, stroke:#34d399, color: #fff, stroke-width: 2px;

class ${order.status === 'confirmed' ? 'F' : 'E'} active;
`;
            break;

        case 'pvr':
            workflow = `
          graph TD
A[Select Movie]--> B[Choose Seats]
B--> C[Add F & B]
C--> D[Payment]
D--> E[Booking Confirmed]
E--> F[M - Ticket Generated]
F--> G[Show Time]

D -.-> H[Payment Failed]
            
            classDef default fill:#1e293b, stroke:#334155, color:#94a3b8;
            classDef active fill:#6366f1, stroke:#818cf8, color: #fff, stroke-width: 3px;
            classDef success fill:#10b981, stroke:#34d399, color: #fff, stroke-width: 2px;

class ${order.status === 'confirmed' ? 'F' : 'E'} active;
`;
            break;

        case 'practo':
            workflow = `
          graph TD
A[Search Doctor]--> B[Select Slot]
B--> C[Patient Details]
C--> D[Payment]
D--> E[Appointment Confirmed]
E--> F[Reminder Sent]
F--> G[Consultation]
G--> H[Prescription]

D -.-> I[Payment Failed]
E -.-> J[Rescheduled]
E -.-> K[Cancelled]
            
            classDef default fill:#1e293b, stroke:#334155, color:#94a3b8;
            classDef active fill:#6366f1, stroke:#818cf8, color: #fff, stroke-width: 3px;

class ${order.status === 'confirmed' ? 'E' : 'D'} active;
`;
            break;

        case 'paytm':
            workflow = `
          graph TD
A[Select Service]--> B[Enter Details]
B--> C[Payment]
C--> D[Processing]
D--> E[Success]

C -.-> F[Payment Failed]
D -.-> G[Transaction Failed]
            
            classDef default fill:#1e293b, stroke:#334155, color:#94a3b8;
            classDef active fill:#6366f1, stroke:#818cf8, color: #fff, stroke-width: 3px;
            classDef success fill:#10b981, stroke:#34d399, color: #fff, stroke-width: 2px;
            classDef error fill: #ef4444, stroke: #f87171, color: #fff, stroke-width: 2px;

class ${order.status === 'delivered' ? 'E' : 'D'} active;
            ${order.status === 'delivered' ? 'class E success;' : ''}
`;
            break;

        default:
            workflow = `
          graph TD
A[Start]--> B[Processing]
B--> C[Completed]
            
            classDef active fill:#6366f1, stroke:#818cf8, color: #fff, stroke-width: 3px;
class B active;
`;
    }

    return workflow;
};
