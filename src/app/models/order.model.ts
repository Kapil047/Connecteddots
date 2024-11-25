export interface Order {
    id: string;
    customOrderNumber: string;
    billingAddressId: number;
    customerId: number;
    storeId: number;
    orderStatusId: number;
    shippingStatusId: number;
    paymentStatusId: number;
    orderSubtotalInclTax: number;
    orderTotal: number;
    createdOnUtc: string; // Use Date if you plan to parse this into a Date object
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
  