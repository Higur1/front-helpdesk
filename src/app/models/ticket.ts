export interface Ticket {
    id?: any;
    createdAt?: string;
    closedAt?: string;
    dueAt?: string;
    overdue?: boolean;
    priority: string;
    status: string;
    category?: string;
    title: string;
    observation: string;
    technicianId: any;
    technicianName: string;
    customerId: any;
    customerName: string;
}
