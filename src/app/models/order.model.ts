export interface Order {
    id?: string;
    customOrderNumber: string;
    customer?: string;
    customerId: number;
    deadline?: string; // Use Date if you plan to parse this into a Date object
    podate?: string; // Use Date if you plan to parse this into a Date object
    deliveryDate?: string; // Use Date if you plan to parse this into a Date object
    orderItems: OrderItem[];
    orderNotes: OrderNote[];
  }
  
  export interface OrderItem {
    productId: number;
    orderItemGuid: string;
    quantity: number;
    style: string;
    attributeDescription: string;
    weight: string;
    color: string;
    product: string;
    uom: string;
  }
  
  export interface OrderNote {
    note: string;
    downloadId: number;
    displayToCustomer: boolean;
  }
  