import React, { createContext, useContext, useState, useEffect } from 'react';
import { Hotel, RoomType, Room, Booking, FoodOrder, LaundryItem, Staff, GoogleReview } from '../types';

interface PMSContextType {
  hotels: Hotel[];
  roomTypes: RoomType[];
  rooms: Room[];
  bookings: Booking[];
  foodOrders: FoodOrder[];
  laundryItems: LaundryItem[];
  staff: Staff[];
  reviews: GoogleReview[];
  currentHotel: Hotel;
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  setCurrentHotelByCode: (code: string) => void;
  addOnboardedHotel: (hotelName: string, city: string, phone: string, email: string, gst: string) => string;
  addBooking: (booking: Omit<Booking, 'id' | 'charges' | 'status' | 'ekycStatus'>) => Booking;
  checkInGuest: (bookingId: string, idType: string, idNumber: string, idPhotoBase64?: string) => void;
  checkOutGuest: (bookingId: string) => void;
  updateHousekeeping: (roomNo: string, status: Room['housekeeping']) => void;
  updateRoomStatus: (roomNo: string, status: Room['status']) => void;
  addFoodOrder: (bookingId: string, itemName: string, qty: number, price: number) => void;
  updateFoodStatus: (orderId: string, status: FoodOrder['status']) => void;
  addLaundryItem: (bookingId: string, itemName: string, qty: number, price: number, vendorName: string) => void;
  updateLaundryStatus: (laundryId: string, status: LaundryItem['status']) => void;
  logAttendance: (staffId: string, date: string, status: 'Present' | 'Absent' | 'Leave') => void;
  markSalaryPaid: (staffId: string) => void;
  submitReviewReply: (reviewId: string, reply: string) => void;
  generateAiReply: (reviewId: string) => Promise<string>;
  updateHotelDetails: (code: string, name: string, city: string, phone: string, email: string, gst: string, logoUrl?: string) => void;
  updateRoomTypes: (types: RoomType[]) => void;
  addRoomType: (type: RoomType) => void;
  deleteRoomType: (typeId: string) => void;
  addCustomRoom: (roomNo: string, typeId: string) => void;
  deleteCustomRoom: (roomNo: string) => void;
  addCustomStaff: (name: string, role: string, salary: number) => void;
}

const PMSContext = createContext<PMSContextType | undefined>(undefined);

const DEMO_HOTELS: Hotel[] = [
  {
    code: "DS-MANSAROVER",
    name: "Hotel Mansarover & PG",
    city: "Jaipur",
    gstNumber: "08AAAAA3333C1Z2",
    phone: "+91 9414055599",
    email: "contact@devhotelmansarover.com",
    plansBought: ["Enterprise Suite"],
    customDomain: "mansaroverpg.devhotelmansarover.com"
  },
  {
    code: "DS-NAMAH",
    name: "Namah Resort, Jim Corbett (DS Group)",
    city: "Jim Corbett",
    gstNumber: "05AAAAA5555G1Z9",
    phone: "+91 9123455588",
    email: "reservations.namah@dsgroup.com",
    plansBought: ["Enterprise Suite"]
  },
  {
    code: "DS-MANU",
    name: "The Manu Maharani, Nainital (DS Group)",
    city: "Nainital",
    gstNumber: "05BBBBB6666G2Z8",
    phone: "+91 9988771122",
    email: "reservations.manu@dsgroup.com",
    plansBought: ["Enterprise Suite"]
  },
  {
    code: "DS-RADISSON",
    name: "Radisson Blu, Guwahati (DS Group)",
    city: "Guwahati",
    gstNumber: "18CCCCC7777D1Z5",
    phone: "+91 9944338800",
    email: "reservations.guwahati@dsgroup.com",
    plansBought: ["Enterprise Premium"]
  },
  {
    code: "DS-DELHI",
    name: "DS Group Residency, Delhi",
    city: "New Delhi",
    gstNumber: "07AAAAA1111A1Z1",
    phone: "+91 9876543210",
    email: "delhi@dsgroup.com",
    plansBought: ["Yearly Premium"]
  }
];

const DEMO_ROOM_TYPES: RoomType[] = [
  {
    id: "deluxe",
    name: "Deluxe AC Room",
    occupancy: 2,
    baseRate: 2499,
    amenities: ["AC", "Free Wi-Fi", "LED TV", "Hot Water", "Tea Maker"],
    totalAvailable: 8,
    imageUrl: "https://images.unsplash.com/photo-1611891405914-ee7266564c39?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "suite",
    name: "Executive Suite",
    occupancy: 3,
    baseRate: 4499,
    amenities: ["AC", "Free Wi-Fi", "Smart TV", "Mini Fridge", "Bathtub", "Living Area"],
    totalAvailable: 4,
    imageUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "family",
    name: "Family Maharaja Room",
    occupancy: 4,
    baseRate: 5999,
    amenities: ["AC", "Free Wi-Fi", "LED TV", "Balcony Vista", "2 Queen Beds", "Dining Table"],
    totalAvailable: 3,
    imageUrl: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80"
  }
];

const DEMO_ROOMS: Room[] = [
  { roomNo: "101", typeId: "deluxe", status: "Occupied", housekeeping: "Clean" },
  { roomNo: "102", typeId: "deluxe", status: "Occupied", housekeeping: "Clean" },
  { roomNo: "103", typeId: "deluxe", status: "Available", housekeeping: "Clean" },
  { roomNo: "104", typeId: "deluxe", status: "Available", housekeeping: "Dirty" },
  { roomNo: "105", typeId: "deluxe", status: "Maintenance", housekeeping: "In Progress" },
  { roomNo: "201", typeId: "suite", status: "Occupied", housekeeping: "Clean" },
  { roomNo: "202", typeId: "suite", status: "Available", housekeeping: "Clean" },
  { roomNo: "203", typeId: "suite", status: "Available", housekeeping: "Dirty" },
  { roomNo: "301", typeId: "family", status: "Occupied", housekeeping: "Clean" },
  { roomNo: "302", typeId: "family", status: "Available", housekeeping: "Clean" },
];

const DEMO_BOOKINGS: Booking[] = [
  {
    id: "BK-8472",
    hotelCode: "DS-NAMAH",
    guestName: "Arjun Sharma",
    guestMobile: "9812345678",
    guestEmail: "arjun@gmail.com",
    roomNo: "101",
    roomType: "Deluxe AC Room",
    checkInDate: "2026-06-14",
    checkOutDate: "2026-06-17",
    adults: 2,
    status: "CheckedIn",
    source: "Direct Web",
    ekycStatus: "Verified",
    guestIdType: "Aadhaar Card",
    guestIdNumber: "XXXX XXXX 8945",
    charges: {
      roomTotal: 7497,
      fbTotal: 350,
      laundryTotal: 120,
      taxTotal: 956,
      grandTotal: 8923
    }
  },
  {
    id: "BK-2931",
    hotelCode: "DS-NAMAH",
    guestName: "Priya Patel",
    guestMobile: "9123456789",
    guestEmail: "priya@yahoo.com",
    roomNo: "201",
    roomType: "Executive Suite",
    checkInDate: "2026-06-15",
    checkOutDate: "2026-06-19",
    adults: 2,
    status: "CheckedIn",
    source: "Booking.com",
    ekycStatus: "Verified",
    guestIdType: "Passport",
    guestIdNumber: "Z8941243",
    charges: {
      roomTotal: 17996,
      fbTotal: 1200,
      laundryTotal: 0,
      taxTotal: 2303,
      grandTotal: 21499
    }
  },
  {
    id: "BK-4422",
    hotelCode: "DS-MANU",
    guestName: "Rajesh Kumar",
    guestMobile: "9345678901",
    guestEmail: "kumar.rajesh@outlook.com",
    roomNo: "301",
    roomType: "Family Maharaja Room",
    checkInDate: "2026-06-13",
    checkOutDate: "2026-06-16",
    adults: 3,
    status: "CheckedIn",
    source: "Walk-In",
    ekycStatus: "Verified",
    guestIdType: "Driving License",
    guestIdNumber: "DL-07342023",
    charges: {
      roomTotal: 17997,
      fbTotal: 800,
      laundryTotal: 300,
      taxTotal: 2291,
      grandTotal: 21388
    }
  },
  {
    id: "BK-1082",
    hotelCode: "DS-NAMAH",
    guestName: "Vikas Dubey",
    guestMobile: "9944332211",
    guestEmail: "vikas.dubey@gmail.com",
    roomNo: "102",
    roomType: "Deluxe AC Room",
    checkInDate: "2026-06-15",
    checkOutDate: "2026-06-18",
    adults: 1,
    status: "CheckedIn",
    source: "MakeMyTrip",
    ekycStatus: "Pending",
    charges: {
      roomTotal: 7497,
      fbTotal: 0,
      laundryTotal: 0,
      taxTotal: 899,
      grandTotal: 8396
    }
  },
  {
    id: "BK-9031",
    hotelCode: "DS-NAMAH",
    guestName: "Meera Nair",
    guestMobile: "9555123456",
    guestEmail: "meera.nair@live.com",
    roomNo: "103",
    roomType: "Deluxe AC Room",
    checkInDate: "2026-06-16",
    checkOutDate: "2026-06-18",
    adults: 2,
    status: "Confirmed",
    source: "Direct Web",
    ekycStatus: "Pending",
    charges: {
      roomTotal: 4998,
      fbTotal: 0,
      laundryTotal: 0,
      taxTotal: 599,
      grandTotal: 5597
    }
  }
];

const DEMO_FOOD_ORDERS: FoodOrder[] = [
  { id: "FO-101", bookingId: "BK-8472", roomNo: "101", itemName: "Paneer Tikka Roti Combo", qty: 1, price: 250, status: 'Delivered', orderTime: "13:00" },
  { id: "FO-102", bookingId: "BK-8472", roomNo: "101", itemName: "Masala Chai", qty: 2, price: 50, status: 'Delivered', orderTime: "17:15" },
  { id: "FO-103", bookingId: "BK-2931", roomNo: "201", itemName: "Butter Chicken with Butter Naan", qty: 2, price: 600, status: 'Delivered', orderTime: "20:30" },
  { id: "FO-104", bookingId: "BK-4422", roomNo: "301", itemName: "South Indian Maharaja Thali", qty: 2, price: 400, status: 'Cooking', orderTime: "08:15" }
];

const DEMO_LAUNDRY: LaundryItem[] = [
  { id: "LA-101", bookingId: "BK-8472", roomNo: "101", itemName: "Cotton Kurta Pajama Dryclean", qty: 1, status: 'Done', vendorName: "Shine Laundry, Delhi Service", price: 120 },
  { id: "LA-102", bookingId: "BK-4422", roomNo: "301", itemName: "Bedsheet & Blanket Softwash", qty: 2, status: 'Sent to Vendor', vendorName: "Super Laundry Express", price: 300 }
];

const DEMO_STAFF: Staff[] = [
  { id: "ST-01", name: "Suresh Chandra", role: "Front Desk Manager", salary: 25000, attendance: {}, status: 'Pending' },
  { id: "ST-02", name: "Ramesh Kumar", role: "Housekeeping Supervisor", salary: 18000, attendance: {}, status: 'Paid' },
  { id: "ST-03", name: "Chef Harish Gauri", role: "Kitchen Cook", salary: 28000, attendance: {}, status: 'Pending' },
  { id: "ST-04", name: "Pinky Singh", role: "Laundry Operator", salary: 15000, attendance: {}, status: 'Paid' }
];

const DEMO_REVIEWS: GoogleReview[] = [
  {
    id: "RV-01",
    author: "Rohan Kapoor",
    rating: 5,
    comment: "Excellent experience staying here! The 1-minute digital check-in directly through WhatsApp and mobile OTP was incredibly fast. Room 101 was spotless (housekeeping is very active). Butter chicken from F&B Restro was hot and delicious. Highly recommend direct website booking!",
    date: "2026-06-14",
    sentiment: "Positive"
  },
  {
    id: "RV-02",
    author: "Nisha Agarwal",
    rating: 4,
    comment: "The direct booking page is highly polished. Checked in late at night, front desk verified my Aadhaar in no time. Rooms are nice, AC works perfectly. Just one issue: laundry delivery was delayed by an hour. Otherwise great PMS tracking and e-bills sent on WhatsApp.",
    date: "2026-06-13",
    sentiment: "Positive"
  },
  {
    id: "RV-03",
    author: "Sanjay Singhal",
    rating: 2,
    comment: "Rooms are good but hot utility water was not working in Suite 201 during the morning hours. Housekeeping supervisor responded quickly but there should have been a check before hand. Restro food billing is very transparent though.",
    date: "2026-06-12",
    sentiment: "Negative"
  }
];

export const PMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hotels, setHotels] = useState<Hotel[]>(() => {
    const saved = localStorage.getItem('tp_hotels');
    if (saved) {
      const parsed = JSON.parse(saved) as Hotel[];
      // If it's an old list (missing Namah Resort), reset to DEMO_HOTELS to ensure user gets the DS Group experience.
      if (!parsed.some(h => h.code === "DS-NAMAH")) {
        return DEMO_HOTELS;
      }
      return parsed;
    }
    return DEMO_HOTELS;
  });

  const [currentHotel, setCurrentHotel] = useState<Hotel>(hotels[0]);

  const [roomTypes, setRoomTypes] = useState<RoomType[]>(() => {
    const saved = localStorage.getItem('tp_room_types');
    return saved ? JSON.parse(saved) : DEMO_ROOM_TYPES;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('tp_bookings');
    if (saved) {
      const parsed = JSON.parse(saved) as Booking[];
      if (!parsed.some(b => b.hotelCode === "DS-NAMAH")) {
        return DEMO_BOOKINGS;
      }
      return parsed;
    }
    return DEMO_BOOKINGS;
  });

  const [rooms, setRooms] = useState<Room[]>(() => {
    const saved = localStorage.getItem('tp_rooms');
    return saved ? JSON.parse(saved) : DEMO_ROOMS;
  });

  const [foodOrders, setFoodOrders] = useState<FoodOrder[]>(() => {
    const saved = localStorage.getItem('tp_food_orders');
    return saved ? JSON.parse(saved) : DEMO_FOOD_ORDERS;
  });

  const [laundryItems, setLaundryItems] = useState<LaundryItem[]>(() => {
    const saved = localStorage.getItem('tp_laundry');
    return saved ? JSON.parse(saved) : DEMO_LAUNDRY;
  });

  const [staff, setStaff] = useState<Staff[]>(() => {
    const saved = localStorage.getItem('tp_staff');
    return saved ? JSON.parse(saved) : DEMO_STAFF;
  });

  const [reviews, setReviews] = useState<GoogleReview[]>(() => {
    const saved = localStorage.getItem('tp_reviews');
    return saved ? JSON.parse(saved) : DEMO_REVIEWS;
  });

  const [language, setLanguageState] = useState<'en' | 'hi'>(() => {
    const saved = localStorage.getItem('tp_lang');
    return (saved === 'hi' || saved === 'en') ? saved : 'en';
  });

  const setLanguage = (lang: 'en' | 'hi') => {
    setLanguageState(lang);
    localStorage.setItem('tp_lang', lang);
  };

  // Persist storage whenever collections change
  useEffect(() => {
    localStorage.setItem('tp_hotels', JSON.stringify(hotels));
  }, [hotels]);

  useEffect(() => {
    localStorage.setItem('tp_room_types', JSON.stringify(roomTypes));
  }, [roomTypes]);

  useEffect(() => {
    localStorage.setItem('tp_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('tp_rooms', JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem('tp_food_orders', JSON.stringify(foodOrders));
  }, [foodOrders]);

  useEffect(() => {
    localStorage.setItem('tp_laundry', JSON.stringify(laundryItems));
  }, [laundryItems]);

  useEffect(() => {
    localStorage.setItem('tp_staff', JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem('tp_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const setCurrentHotelByCode = (code: string) => {
    const found = hotels.find(h => h.code === code);
    if (found) setCurrentHotel(found);
  };

  const addOnboardedHotel = (hotelName: string, city: string, phone: string, email: string, gst: string) => {
    const sanitizedCode = "TP-" + hotelName.replace(/\s+/g, '-').toUpperCase().substring(0, 10) + "-" + Math.floor(100 + Math.random() * 900);
    const newHotel: Hotel = {
      code: sanitizedCode,
      name: hotelName,
      city,
      phone,
      email,
      gstNumber: gst || "07XXXXX9999X1Z9",
      plansBought: ["3-Month Premium Trial"]
    };
    setHotels(prev => [...prev, newHotel]);
    return sanitizedCode;
  };

  const updateHotelDetails = (code: string, name: string, city: string, phone: string, email: string, gst: string, logoUrl?: string) => {
    setHotels(prev => prev.map(h => {
      if (h.code === code) {
        const updated = { ...h, name, city, phone, email, gstNumber: gst, logoUrl };
        if (currentHotel.code === code) {
          setCurrentHotel(updated);
        }
        return updated;
      }
      return h;
    }));
  };

  const updateRoomTypes = (types: RoomType[]) => {
    setRoomTypes(types);
  };

  const addRoomType = (type: RoomType) => {
    setRoomTypes(prev => {
      if (prev.some(t => t.id === type.id)) {
        return prev.map(t => t.id === type.id ? type : t);
      }
      return [...prev, type];
    });
  };

  const deleteRoomType = (typeId: string) => {
    setRoomTypes(prev => prev.filter(t => t.id !== typeId));
  };

  const addCustomRoom = (roomNo: string, typeId: string) => {
    setRooms(prev => {
      if (prev.some(r => r.roomNo === roomNo)) {
        return prev.map(r => r.roomNo === roomNo ? { ...r, typeId } : r);
      }
      return [...prev, { roomNo, typeId, status: 'Available', housekeeping: 'Clean' }];
    });
  };

  const deleteCustomRoom = (roomNo: string) => {
    setRooms(prev => prev.filter(r => r.roomNo !== roomNo));
  };

  const addCustomStaff = (name: string, role: string, salary: number) => {
    const newStaffId = "ST-" + Math.floor(100 + Math.random() * 900);
    const newMember: Staff = {
      id: newStaffId,
      name,
      role,
      salary,
      attendance: {},
      status: 'Pending'
    };
    setStaff(prev => [...prev, newMember]);
  };

  const addBooking = (newBookDetails: Omit<Booking, 'id' | 'charges' | 'status' | 'ekycStatus'>) => {
    const uniqueId = "BK-" + Math.floor(1000 + Math.random() * 9000);
    
    // Find base charge from the type
    const date1 = new Date(newBookDetails.checkInDate);
    const date2 = new Date(newBookDetails.checkOutDate);
    const timeDiff = Math.abs(date2.getTime() - date1.getTime());
    const nightCount = Math.max(1, Math.ceil(timeDiff / (1000 * 3600 * 24)));
    
    let baseRate = 2499;
    if (newBookDetails.roomType.includes("Suite")) baseRate = 4499;
    else if (newBookDetails.roomType.includes("Family")) baseRate = 5999;
    
    const roomTotal = baseRate * nightCount;
    const taxTotal = Math.round(roomTotal * 0.12);
    const grandTotal = roomTotal + taxTotal;

    const fullBooking: Booking = {
      ...newBookDetails,
      id: uniqueId,
      status: "Confirmed",
      ekycStatus: "Pending",
      charges: {
        roomTotal,
        fbTotal: 0,
        laundryTotal: 0,
        taxTotal,
        grandTotal
      }
    };

    setBookings(prev => [fullBooking, ...prev]);
    return fullBooking;
  };

  const checkInGuest = (bookingId: string, idType: string, idNumber: string, idPhotoBase64?: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        // Automatically allocate available room of this type if none exists
        let chosenRoom = b.roomNo;
        if (!chosenRoom) {
          const matchedType = b.roomType.toLowerCase().includes("suite") ? "suite" : (b.roomType.toLowerCase().includes("family") ? "family" : "deluxe");
          const firstAvailableRoom = rooms.find(r => r.typeId === matchedType && r.status === "Available");
          chosenRoom = firstAvailableRoom ? firstAvailableRoom.roomNo : "103"; // fallback
        }

        // Mark allocated room as Occupied and housekeeping as Clean
        setRooms(rPrev => rPrev.map(room => {
          if (room.roomNo === chosenRoom) {
            return { ...room, status: 'Occupied' };
          }
          return room;
        }));

        return {
          ...b,
          status: 'CheckedIn',
          ekycStatus: 'Verified',
          guestIdType: idType,
          guestIdNumber: idNumber,
          guestIdImage: idPhotoBase64,
          roomNo: chosenRoom
        };
      }
      return b;
    }));
  };

  const checkOutGuest = (bookingId: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        // Mark room as Available but Dirty
        if (b.roomNo) {
          setRooms(rPrev => rPrev.map(room => {
            if (room.roomNo === b.roomNo) {
              return { ...room, status: 'Available', housekeeping: 'Dirty' };
            }
            return room;
          }));
        }
        return {
          ...b,
          status: 'CheckedOut'
        };
      }
      return b;
    }));
  };

  const updateHousekeeping = (roomNo: string, housekeeping: Room['housekeeping']) => {
    setRooms(prev => prev.map(r => {
      if (r.roomNo === roomNo) {
        return { ...r, housekeeping };
      }
      return r;
    }));
  };

  const updateRoomStatus = (roomNo: string, status: Room['status']) => {
    setRooms(prev => prev.map(r => {
      if (r.roomNo === roomNo) {
        return { ...r, status };
      }
      return r;
    }));
  };

  const addFoodOrder = (bookingId: string, itemName: string, qty: number, price: number) => {
    const targetBooking = bookings.find(b => b.id === bookingId);
    const roomNo = targetBooking ? targetBooking.roomNo : "101";
    const ordId = "FO-" + Math.floor(100 + Math.random() * 900);
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newOrder: FoodOrder = {
      id: ordId,
      bookingId,
      roomNo,
      itemName,
      qty,
      price,
      status: 'Ordered',
      orderTime: timeStr
    };

    setFoodOrders(prev => [...prev, newOrder]);

    // Accumulate invoice charge
    setBookings(prevBookings => prevBookings.map(b => {
      if (b.id === bookingId) {
        const addonCost = price * qty;
        const newFbTotal = b.charges.fbTotal + addonCost;
        const taxTotal = Math.round((b.charges.roomTotal + newFbTotal + b.charges.laundryTotal) * 0.12);
        const grandTotal = b.charges.roomTotal + newFbTotal + b.charges.laundryTotal + taxTotal;
        return {
          ...b,
          charges: {
            ...b.charges,
            fbTotal: newFbTotal,
            taxTotal,
            grandTotal
          }
        };
      }
      return b;
    }));
  };

  const updateFoodStatus = (orderId: string, status: FoodOrder['status']) => {
    setFoodOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status };
      }
      return o;
    }));
  };

  const addLaundryItem = (bookingId: string, itemName: string, qty: number, price: number, vendorName: string) => {
    const targetBooking = bookings.find(b => b.id === bookingId);
    const roomNo = targetBooking ? targetBooking.roomNo : "101";
    const laundryId = "LA-" + Math.floor(100 + Math.random() * 900);

    const newLaundry: LaundryItem = {
      id: laundryId,
      bookingId,
      roomNo,
      itemName,
      qty,
      status: 'Pending',
      vendorName,
      price
    };

    setLaundryItems(prev => [...prev, newLaundry]);

    // Accumulate bill charge
    setBookings(prevBookings => prevBookings.map(b => {
      if (b.id === bookingId) {
        const addonCost = price * qty;
        const newLaundryTotal = b.charges.laundryTotal + addonCost;
        const taxTotal = Math.round((b.charges.roomTotal + b.charges.fbTotal + newLaundryTotal) * 0.12);
        const grandTotal = b.charges.roomTotal + b.charges.fbTotal + newLaundryTotal + taxTotal;
        return {
          ...b,
          charges: {
            ...b.charges,
            laundryTotal: newLaundryTotal,
            taxTotal,
            grandTotal
          }
        };
      }
      return b;
    }));
  };

  const updateLaundryStatus = (laundryId: string, status: LaundryItem['status']) => {
    setLaundryItems(prev => prev.map(l => {
      if (l.id === laundryId) {
        return { ...l, status };
      }
      return l;
    }));
  };

  const logAttendance = (staffId: string, date: string, status: 'Present' | 'Absent' | 'Leave') => {
    setStaff(prev => prev.map(s => {
      if (s.id === staffId) {
        return {
          ...s,
          attendance: {
            ...s.attendance,
            [date]: status
          }
        };
      }
      return s;
    }));
  };

  const markSalaryPaid = (staffId: string) => {
    setStaff(prev => prev.map(s => {
      if (s.id === staffId) {
        return { ...s, status: 'Paid' };
      }
      return s;
    }));
  };

  const submitReviewReply = (reviewId: string, reply: string) => {
    setReviews(prev => prev.map(r => {
      if (r.id === reviewId) {
        return { ...r, replyText: reply };
      }
      return r;
    }));
  };

  // Uses the Gemini API to respond to user reviews!
  const generateAiReply = async (reviewId: string): Promise<string> => {
    const revObj = reviews.find(r => r.id === reviewId);
    if (!revObj) return "Dhanayavad / Thank you for your feedback.";
    
    try {
      const response = await fetch("/api/ai/respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: revObj.rating,
          comment: revObj.comment,
          author: revObj.author
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reply) {
          setReviews(prev => prev.map(r => {
            if (r.id === reviewId) {
              return { ...r, aiSuggestedReply: data.reply };
            }
            return r;
          }));
          return data.reply;
        }
      }
      
      // Fallback response generator directly on client side if API call is mock or empty
      throw new Error("Direct fallback");
    } catch {
      // Local highly personalized fallback responses
      const rating = revObj.rating;
      const author = revObj.author;
      const hotel = currentHotel.name;
      let reply = "";
      if (rating >= 4) {
        reply = `प्रिय ${author},\n\n${hotel} में ठहरने और हमें 5-स्टार रेटिंग देने के लिए आपका बहुत-बहुत धन्यवाद! यह जानकर बहुत खुशी हुई कि आपको हमारा 1-मिनट चेक-इन और F&B रेस्टोरेंट का स्वादिष्ट भोजन पसंद आया। हम अगली बार आपकी बेहतर सेवा के लिए उत्सुक हैं।\n\nसादर,\nटीम ${hotel}`;
      } else {
        reply = `नमस्ते ${author},\n\nआपके फीडबैक के लिए धन्यवाद। होटल ${hotel} में आपको हुई असुविधा के लिए हमें गहरा खेद है। विशेष रूप सेLaundry डिलीवरी और गर्म पानी की सेवा में हुई देरी सुधारने के लिए हम तुरंत आवश्यक कदम उठा रहे हैं। आशा है कि आप हमें भविष्य में एक और अवसर देंगे ताकि हम आपको पूर्ण संतुष्टि प्रदान कर सकें।\n\nसादर,\nटीम ${hotel}`;
      }
      
      setReviews(prev => prev.map(r => {
        if (r.id === reviewId) {
          return { ...r, aiSuggestedReply: reply };
        }
        return r;
      }));
      return reply;
    }
  };

  return (
    <PMSContext.Provider value={{
      hotels,
      roomTypes,
      rooms,
      bookings,
      foodOrders,
      laundryItems,
      staff,
      reviews,
      currentHotel,
      language,
      setLanguage,
      setCurrentHotelByCode,
      addOnboardedHotel,
      addBooking,
      checkInGuest,
      checkOutGuest,
      updateHousekeeping,
      updateRoomStatus,
      addFoodOrder,
      updateFoodStatus,
      addLaundryItem,
      updateLaundryStatus,
      logAttendance,
      markSalaryPaid,
      submitReviewReply,
      generateAiReply,
      updateHotelDetails,
      updateRoomTypes,
      addRoomType,
      deleteRoomType,
      addCustomRoom,
      deleteCustomRoom,
      addCustomStaff
    }}>
      {children}
    </PMSContext.Provider>
  );
};

export const usePMS = () => {
  const context = useContext(PMSContext);
  if (!context) throw new Error('usePMS must be used within a PMSProvider');
  return context;
};
