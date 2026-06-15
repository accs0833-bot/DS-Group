export interface Hotel {
  code: string;
  name: string;
  city: string;
  logoUrl?: string;
  gstNumber: string;
  phone: string;
  email: string;
  plansBought: string[];
  customDomain?: string;
}

export interface RoomType {
  id: string;
  name: string;
  occupancy: number;
  baseRate: number;
  amenities: string[];
  totalAvailable: number;
  imageUrl?: string;
}

export interface Room {
  roomNo: string;
  typeId: string;
  status: 'Available' | 'Occupied' | 'Maintenance';
  housekeeping: 'Clean' | 'Dirty' | 'In Progress';
}

export interface Booking {
  id: string;
  hotelCode: string;
  guestName: string;
  guestMobile: string;
  guestEmail: string;
  roomNo: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  status: 'Confirmed' | 'CheckedIn' | 'CheckedOut' | 'Cancelled';
  source: 'Direct Web' | 'Booking.com' | 'MakeMyTrip' | 'Walk-In';
  specialRequest?: string;
  ekycStatus: 'Pending' | 'Verified' | 'Failed';
  guestIdType?: string;
  guestIdNumber?: string;
  guestIdImage?: string;
  charges: {
    roomTotal: number;
    fbTotal: number;
    laundryTotal: number;
    taxTotal: number;
    grandTotal: number;
  };
}

export interface FoodOrder {
  id: string;
  bookingId: string;
  roomNo: string;
  itemName: string;
  qty: number;
  price: number;
  status: 'Ordered' | 'Cooking' | 'Delivered';
  orderTime: string;
}

export interface LaundryItem {
  id: string;
  bookingId: string;
  roomNo: string;
  itemName: string;
  qty: number;
  status: 'Pending' | 'Sent to Vendor' | 'Done';
  vendorName: string;
  price: number;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  salary: number;
  attendance: { [date: string]: 'Present' | 'Absent' | 'Leave' };
  status: 'Paid' | 'Pending';
}

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  replyText?: string;
  aiSuggestedReply?: string;
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
}
