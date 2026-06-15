import React, { useState } from 'react';
import { 
  Building, Calendar, Users, ListFilter, ClipboardList, Utensils, ShieldAlert,
  Sparkles, Check, CheckSquare, Plus, Clock, FileText, Search, UserCheck, 
  MapPin, Printer, RefreshCw, Send, DollarSign, Loader2, Star, CheckCircle, Camera,
  Sliders, Settings, ArrowRight, PlusCircle, Globe, Code, PlayCircle
} from 'lucide-react';
import { usePMS } from '../context/PMSContext';
import { Booking, Room, Staff, GoogleReview } from '../types';

type DashboardTab = 'pms_setup' | 'group_hq' | 'overview' | 'checkin' | 'calendar' | 'kitchen' | 'laundry' | 'staff' | 'reviews';

const hashByDashboardTab: Partial<Record<DashboardTab, string>> = {
  staff: 'app-stafflist'
};

const dashboardTabByHash: Record<string, DashboardTab> = {
  'app-stafflist': 'staff'
};

interface DashboardPortalProps {
  initialTab?: DashboardTab;
}

export default function DashboardPortal({ initialTab }: DashboardPortalProps) {
  const { 
    currentHotel, hotels, setCurrentHotelByCode, addOnboardedHotel,
    roomTypes, rooms, bookings, foodOrders, laundryItems,
    staff, reviews, checkInGuest, checkOutGuest, updateHousekeeping,
    addFoodOrder, updateFoodStatus, addLaundryItem, updateLaundryStatus,
    logAttendance, markSalaryPaid, submitReviewReply, generateAiReply,
    updateHotelDetails, updateRoomTypes, addRoomType, deleteRoomType,
    addCustomRoom, deleteCustomRoom, addCustomStaff,
    language
  } = usePMS();

  // Sidebar Tabs
  const [activeTab, setActiveTab] = useState<DashboardTab>(initialTab || 'pms_setup');

  // Filter state for Bookings
  const [bookingFilter, setBookingFilter] = useState<'All' | 'Confirmed' | 'CheckedIn' | 'CheckedOut'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // eKYC check-in modal/state
  const [selectedBookingForCheckin, setSelectedBookingForCheckin] = useState<Booking | null>(null);
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumber, setIdNumber] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState('');

  // F&B order form
  const [selectedBookingForFood, setSelectedBookingForFood] = useState<string>('');
  const [orderItem, setOrderItem] = useState('Paneer Tikka Roti Combo');
  const [orderQty, setOrderQty] = useState(1);
  const [orderPrice, setOrderPrice] = useState(250);

  // Laundry order form
  const [selectedBookingForLaundry, setSelectedBookingForLaundry] = useState<string>('');
  const [laundryItem, setLaundryItem] = useState('Bedsheet & Blanket Softwash');
  const [laundryQty, setLaundryQty] = useState(2);
  const [laundryPrice, setLaundryPrice] = useState(150);
  const [laundryVendor, setLaundryVendor] = useState('Super Laundry Express');

  // AI response loading state
  const [aiLoading, setAiLoading] = useState<{ [id: string]: boolean }>({});
  const [editingReply, setEditingReply] = useState<{ [id: string]: string }>({});

  // DS Onboarding Portfolio State
  const [onboardName, setOnboardName] = useState('');
  const [onboardCity, setOnboardCity] = useState('');
  const [onboardPhone, setOnboardPhone] = useState('');
  const [onboardEmail, setOnboardEmail] = useState('');
  const [onboardGst, setOnboardGst] = useState('');
  const [onboardSuccessMsg, setOnboardSuccessMsg] = useState('');

  // DS Corporate Group AI assistant
  const [corpAiQuestion, setCorpAiQuestion] = useState('Which property is performing best?');
  const [corpAiAnswer, setCorpAiAnswer] = useState('');
  const [corpAiLoading, setCorpAiLoading] = useState(false);

  // Local PMS Setup Wizard States
  const [setupStep, setSetupStep] = useState(1);
  const [setupHotelName, setSetupHotelName] = useState(currentHotel.name);
  const [setupHotelCity, setSetupHotelCity] = useState(currentHotel.city);
  const [setupHotelPhone, setSetupHotelPhone] = useState(currentHotel.phone);
  const [setupHotelEmail, setSetupHotelEmail] = useState(currentHotel.email);
  const [setupHotelGst, setSetupHotelGst] = useState(currentHotel.gstNumber);
  const [setupHotelPolicy, setSetupHotelPolicy] = useState('12:00 PM Standard Check-Out');
  const [setupHotelWifi, setSetupHotelWifi] = useState('DSGroup_Premium_Guest');
  const [setupSuccessNotify, setSetupSuccessNotify] = useState('');

  // Step 2 custom rates state
  const [editableRoomTypes, setEditableRoomTypes] = useState(roomTypes);
  // Step 2 new category states
  const [newCatId, setNewCatId] = useState('');
  const [newCatName, setNewCatName] = useState('');
  const [newCatOccupancy, setNewCatOccupancy] = useState(2);
  const [newCatRate, setNewCatRate] = useState(2000);
  const [newCatAmenities, setNewCatAmenities] = useState('WiFi, AC, Tea Maker, LED Smart TV');
  const [newCatImageUrl, setNewCatImageUrl] = useState('');
  // Step 3 custom room add
  const [newRoomNo, setNewRoomNo] = useState('');
  const [newRoomTypeId, setNewRoomTypeId] = useState('deluxe');
  // Live Room Matrix inline state
  const [liveRoomNo, setLiveRoomNo] = useState('');
  const [liveRoomTypeId, setLiveRoomTypeId] = useState('deluxe');
  // Step 4 custom staff add
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('Front Desk Executive');
  const [newStaffSalary, setNewStaffSalary] = useState(16000);

  React.useEffect(() => {
    setSetupHotelName(currentHotel.name);
    setSetupHotelCity(currentHotel.city);
    setSetupHotelPhone(currentHotel.phone);
    setSetupHotelEmail(currentHotel.email);
    setSetupHotelGst(currentHotel.gstNumber);
    setEditableRoomTypes(roomTypes);
  }, [currentHotel, roomTypes]);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  React.useEffect(() => {
    const handleHashChange = () => {
      const nextTab = dashboardTabByHash[window.location.hash.replace('#', '')];
      if (nextTab) {
        setActiveTab(nextTab);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleDashboardTabChange = (tab: DashboardTab) => {
    setActiveTab(tab);
    const nextHash = hashByDashboardTab[tab];
    if (nextHash) {
      window.history.replaceState(null, '', `#${nextHash}`);
    }
  };

  // Active Hotel bookings only
  const hotelBookings = bookings.filter(b => b.hotelCode === currentHotel.code);

  // Compute stats
  const totalRoomsCount = rooms.length;
  const occupiedRoomsCount = rooms.filter(r => r.status === 'Occupied').length;
  const occupancyRate = Math.round((occupiedRoomsCount / totalRoomsCount) * 100) || 0;
  const activeStays = hotelBookings.filter(b => b.status === 'CheckedIn');
  const activeConfirmed = hotelBookings.filter(b => b.status === 'Confirmed');

  const todayRevenue = hotelBookings
    .filter(b => b.status === 'CheckedIn' || b.status === 'CheckedOut')
    .reduce((sum, b) => sum + b.charges.grandTotal, 0);

  const pendingHousekeeping = rooms.filter(r => r.housekeeping === 'Dirty').length;

  const handleAskCorpAi = () => {
    setCorpAiLoading(true);
    setCorpAiAnswer('');
    
    setTimeout(() => {
      const activeCheckedInCount = bookings.filter(b => b.status === 'CheckedIn').length;
      const totalGroupRevenue = bookings.reduce((sum, b) => sum + b.charges.grandTotal, 0);
      const pendingEkycCount = bookings.filter(b => b.ekycStatus === 'Pending').length;
      
      let answer = "";
      if (corpAiQuestion.includes("best")) {
        answer = `🌟 Namah Resort, Jim Corbett (DS Group) is currently our star performer. Out of the total consolidated portfolio cashflow of ₹${totalGroupRevenue.toLocaleString()} INR, Namah Resort has contributed the major share with active stays. It currently lists ${activeCheckedInCount} active checked-in stays, and enjoys solid eKYC compliance. The Manu Maharani Nainital is also tracking steadily at ₹21,388.`;
      } else if (corpAiQuestion.includes("financial")) {
        const namahRev = bookings.filter(b => b.hotelCode === 'DS-NAMAH').reduce((sum, b) => sum + b.charges.grandTotal, 0);
        const manuRev = bookings.filter(b => b.hotelCode === 'DS-MANU').reduce((sum, b) => sum + b.charges.grandTotal, 0);
        const delhiRev = bookings.filter(b => b.hotelCode === 'DS-DELHI').reduce((sum, b) => sum + b.charges.grandTotal, 0);
        
        answer = `📊 DS GROUP FINANCIAL snapshot across properties:\n\n` +
                 `1. Namah Resort, Jim Corbett: ₹${namahRev.toLocaleString()} INR\n` +
                 `2. The Manu Maharani, Nainital: ₹${manuRev.toLocaleString()} INR\n` +
                 `3. DS Group Residency, Delhi: ₹${delhiRev.toLocaleString()} INR\n` +
                 `4. Radisson Blu, Guwahati: ₹0 (No matching bookings)\n\n` +
                 `• Total Consolidated Portfolio Intake: ₹${totalGroupRevenue.toLocaleString()} INR\n` +
                 `• Total Tax Contributions (12% GST): ₹${Math.round(totalGroupRevenue * 0.12).toLocaleString()} INR. All properties are fully compliant.`;
      } else if (corpAiQuestion.includes("eKYC")) {
        answer = `🛡️ eKYC Compliance Status: Active Group-wide Secure Feed\n\n` +
                 `• Active Stays: ${activeCheckedInCount} stays verified.\n` +
                 `• Warnings: We have ${pendingEkycCount} bookings with pending eKYC details. The major alert is for guest 'Vikas Dubey' scheduled for room allocation. Recommend triggering the automated 1-Min WhatsApp eKYC check link.`;
      } else {
        answer = `📋 DS GROUP ENTERPRISE HOTEL OPERATIONAL MEMO\n\n` +
                 `To: DS Group Luxury Hospitality Division Directors\n` +
                 `Date: 2026-06-15\n\n` +
                 `We have successfully pooled operations for ${hotels.length} luxury hotel properties under the DS Group SaaS engine. Direct website booking engine has driven 60% of bookings, completely bypassing standard travel agent commissions. Recommend consolidating kitchen inventories for Nainital and Corbett. All backend logs are running optimally.`;
      }
      setCorpAiAnswer(answer);
      setCorpAiLoading(false);
    }, 500);
  };

  // Simulate scanning of ID
  const handleIdScanSimulation = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setScanDone(true);
      // Mock Aadhaar or standard ID patterns
      if (idType === 'Aadhaar Card') {
        const randomNo = Math.floor(1000 + Math.random() * 9000) + " " + Math.floor(1000 + Math.random() * 9000) + " " + Math.floor(1000 + Math.random() * 9000);
        setIdNumber(randomNo);
      } else {
        setIdNumber("Z" + Math.floor(1000000 + Math.random() * 9000000));
      }
      setCapturedPhoto("https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"); // simulated guest facial capture
    }, 2000);
  };

  const handleCompleteCheckIn = () => {
    if (selectedBookingForCheckin) {
      checkInGuest(
        selectedBookingForCheckin.id,
        idType,
        idNumber || "MOCK-123456",
        capturedPhoto
      );
      // Reset
      setSelectedBookingForCheckin(null);
      setScanDone(false);
      setIdNumber('');
      setCapturedPhoto('');
    }
  };

  const executeCheckoutInvoicePrint = (booking: Booking) => {
    checkOutGuest(booking.id);
    alert(`CHECKOUT SUCCESSFUL! Invoice GST-receipt of ₹${booking.charges.grandTotal} is simulated for printing.`);
  };

  const handleAiReviewGenerate = async (reviewId: string) => {
    setAiLoading(prev => ({ ...prev, [reviewId]: true }));
    try {
      const generated = await generateAiReply(reviewId);
      setEditingReply(prev => ({ ...prev, [reviewId]: generated }));
    } catch {
      // Handle fallback inside context is automatic
    } finally {
      setAiLoading(prev => ({ ...prev, [reviewId]: false }));
    }
  };

  return (
    <div id="dashboard-portal-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs font-sans">
      
      {/* Upper Tenancy Switcher Bar */}
      <div className="lg:col-span-12 bg-white rounded-xl shadow-sm border border-slate-100 p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Building className="w-5 h-5 text-emerald-600" />
          <div>
            <h2 className="font-bold text-slate-800 text-sm">
              {language === 'hi' ? "प्रवेश नियंत्रण कक्ष" : "PMS Command Center"}
            </h2>
            <p className="text-slate-400 text-[10px]">
              {language === 'hi' 
                ? "एकाधिक होटल संपत्तियों के लिए क्लाउड पीएमएस और एचएमएस" 
                : "Cloud PMS & HMS for Multiple Properties"}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="font-semibold text-slate-500 uppercase tracking-widest text-[10px]">
            {language === 'hi' ? "सक्रिय होटल:" : "Active Hotel:"}
          </label>
          <select
            value={currentHotel.code}
            onChange={(e) => setCurrentHotelByCode(e.target.value)}
            className="bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold rounded-lg p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
          >
            {hotels.map((h) => (
              <option key={h.code} value={h.code}>{h.name} ({h.city})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid Left: Navigation Sidebar */}
      <div className="lg:col-span-3 space-y-2">
        {[
          { id: 'pms_setup', label: language === 'hi' ? '⚙️ पीएमएस सेटअप विज़ार्ड' : '⚙️ PMS Setup Wizard', badge: '6 Steps' },
          { id: 'group_hq', label: language === 'hi' ? '🏟️ डी एस ग्रुप मुख्यालय' : '🏟️ DS Group HQ Portal', badge: hotels.length + ' Hotels' },
          { id: 'overview', label: language === 'hi' ? 'डैशबोर्ड अवलोकन' : 'Dashboard Overview', badge: activeStays.length + ' Stays' },
          { id: 'checkin', label: language === 'hi' ? '1-मिनट फ्रंट eKYC' : '1-Min Front eKYC', badge: activeConfirmed.length + ' pending' },
          { id: 'calendar', label: language === 'hi' ? 'लाइव कमरा मैट्रिक्स' : 'Live Room Matrix', badge: rooms.filter(r => r.status === 'Available').length + ' vacant' },
          { id: 'kitchen', label: language === 'hi' ? 'रसोई कैफ़े (F&B KOT)' : 'Kitchen F&B Restro', badge: foodOrders.filter(f => f.status !== 'Delivered').length + ' orders' },
          { id: 'laundry', label: language === 'hi' ? 'लॉन्ड्री प्रबंधन' : 'Laundry ops', badge: laundryItems.filter(l => l.status !== 'Done').length + ' loads' },
          { id: 'staff', label: language === 'hi' ? 'स्टाफ और वेतन' : 'Staff & Payroll', badge: staff.length + ' members' },
          { id: 'reviews', label: language === 'hi' ? 'गूगल रिव्यूज और AI' : 'Google reviews & AI', badge: reviews.length + ' reviews' }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleDashboardTabChange(item.id as DashboardTab)}
            className={`w-full flex items-center justify-between p-3 rounded-xl font-semibold text-left transition ${
              activeTab === item.id 
                ? 'bg-emerald-600 text-white shadow-md' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-100'
            }`}
          >
            <span>{item.label}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${
              activeTab === item.id ? 'bg-emerald-500 text-emerald-50' : 'bg-slate-100 text-slate-500 font-normal'
            }`}>
              {item.badge}
            </span>
          </button>
        ))}

        {/* Dynamic Plan details block inside sidebar */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 text-white space-y-2.5 shadow-md">
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase font-bold text-emerald-400 font-mono tracking-wider">Plan License</span>
            <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[8px] font-bold">Active</span>
          </div>
          <div>
            <p className="font-bold text-sm text-slate-100">{currentHotel.plansBought[0] || "Quarterly Standard"}</p>
            <p className="text-[10px] text-slate-400 mt-1">Gst Number: {currentHotel.gstNumber}</p>
          </div>
          <div className="border-t border-slate-700 pt-2 text-[10px] text-slate-400 leading-relaxed">
            WhatsApp confirmations & daily eKYC logs fully enabled.
          </div>
        </div>
      </div>

      {/* Grid Right: Active Portals */}
      <div className="lg:col-span-9 space-y-6">

        {/* PMSSETUP WIZARD TAB */}
        {activeTab === 'pms_setup' && (
          <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 shadow-sm space-y-8 animate-fade-in">
            {/* Header with gradient badge and clear description */}
            <div className="space-y-2 border-b border-slate-100 pb-5">
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
                <Sliders className="w-3 h-3 text-emerald-600 animate-spin" /> HOTEL PMS INITIALIZATION WIZARD
              </span>
              <h1 className="text-2xl font-bold text-slate-800">
                Property Calibration Station (पीएमएस सेटअप विज़ार्ड)
              </h1>
              <p className="text-slate-500 text-xs md:text-sm">
                This guided process sets up your hotel, inventory groups, floor room mapping, staff payroll configuration, and live booking engine connections. Keep track of progress below.
              </p>
            </div>

            {/* Stepper progress tracker bar */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-2 border-b border-slate-100 pb-6 text-center text-[10px] font-bold uppercase tracking-wider">
              {[
                { step: 1, label: '1. Hotel Profile' },
                { step: 2, label: '2. Tariff guide' },
                { step: 3, label: '3. Room Matrix' },
                { step: 4, label: '4. Staff setup' },
                { step: 5, label: '5. Integration' },
                { step: 6, label: '6. Live desk!' }
              ].map((item) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSetupStep(item.step)}
                  className={`py-2 px-3 rounded-lg border transition ${
                    setupStep === item.step
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                      : setupStep > item.step
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-50 text-slate-400 border-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1">
                    {setupStep > item.step ? <CheckCircle className="w-3 h-3 text-emerald-600" /> : null}
                    <span>{item.label}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Step Content blocks */}
            <div className="space-y-6">

              {/* SUCCESS POPUP ALERT */}
              {setupSuccessNotify && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs font-semibold flex items-center justify-between shadow-inner">
                  <span className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 animate-pulse" />
                    {setupSuccessNotify}
                  </span>
                  <button type="button" onClick={() => setSetupSuccessNotify('')} className="text-slate-400 hover:text-slate-600">×</button>
                </div>
              )}

              {/* STEP 1: HOTEL PROFILE */}
              {setupStep === 1 && (
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                    <h3 className="font-bold text-slate-800 text-xs">Step 1: Core Property Parameters</h3>
                    <p className="text-slate-500 text-[11px]">Verify contact credentials, location, registration codes and active amenities for the selected building code: <strong className="font-mono text-emerald-700">{currentHotel.code}</strong></p>
                  </div>

                  <form onSubmit={(e) => {
                    e.preventDefault();
                    updateHotelDetails(currentHotel.code, setupHotelName, setupHotelCity, setupHotelPhone, setupHotelEmail, setupHotelGst);
                    setSetupSuccessNotify("Core hotel credentials updated successfully! Let's proceed to Tariff Configurations.");
                    setTimeout(() => setSetupSuccessNotify(''), 5000);
                    setSetupStep(2);
                  }} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Hotel Name (होटल नाम) *</label>
                      <input 
                        type="text" 
                        required 
                        value={setupHotelName} 
                        onChange={(e) => setSetupHotelName(e.target.value)} 
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Operating City (शहर) *</label>
                      <input 
                        type="text" 
                        required 
                        value={setupHotelCity} 
                        onChange={(e) => setSetupHotelCity(e.target.value)} 
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Reservations Phone (फ़ोन नंबर) *</label>
                      <input 
                        type="text" 
                        required 
                        value={setupHotelPhone} 
                        onChange={(e) => setSetupHotelPhone(e.target.value)} 
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Reservations Email (ईमेल) *</label>
                      <input 
                        type="email" 
                        required 
                        value={setupHotelEmail} 
                        onChange={(e) => setSetupHotelEmail(e.target.value)} 
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">GSTIN Identification Number (Optional)</label>
                      <input 
                        type="text" 
                        value={setupHotelGst} 
                        onChange={(e) => setSetupHotelGst(e.target.value)} 
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono uppercase"
                        placeholder="e.g. 05AAAAA5555G1Z9"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Wireless Net Access SSID (WiFi Code)</label>
                      <input 
                        type="text" 
                        value={setupHotelWifi} 
                        onChange={(e) => setSetupHotelWifi(e.target.value)} 
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-emerald-500 focus:outline-none font-sans"
                        placeholder="DSGroup_Premium_Guest"
                      />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Checkout & Grace Period Policy</label>
                      <select 
                        value={setupHotelPolicy} 
                        onChange={(e) => setSetupHotelPolicy(e.target.value)} 
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      >
                        <option value="12:00 PM Standard Check-Out">12:00 PM (Noon) Standard Check-Out - Recommended</option>
                        <option value="11:00 AM Strict Check-Out">11:00 AM Strict Check-Out (Express Clean)</option>
                        <option value="24-Hour Rolling Stay Cycle">24-Hour Rolling Stay Cycle (Flexible Check-In time)</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 flex justify-end gap-3 pt-4">
                      <button 
                        type="submit" 
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-6 rounded-lg transition text-xs shadow-md inline-flex items-center gap-1"
                      >
                        Save Details & Advance <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* STEP 2: TARIFF CONFIGS */}
              {setupStep === 2 && (
                <div className="space-y-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                    <h3 className="font-bold text-slate-800 text-xs">Step 2: Room Tariff Guide & Amenities</h3>
                    <p className="text-slate-500 text-[11px]">Adjust base pricing per night, guest capacities, index tags and features for standard room class categories. Direct guests will see these rates upon checkout.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {editableRoomTypes.map((type, index) => (
                      <div key={type.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
                        <img 
                          src={type.imageUrl || "https://images.unsplash.com/photo-1611891405914-ee7266564c39?auto=format&fit=crop&w=300&q=80"} 
                          alt={type.name} 
                          className="w-full h-32 object-cover" 
                        />
                        <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
                          <div>
                            <span className="bg-slate-100 text-slate-800 text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded">ID: {type.id}</span>
                            <h4 className="font-bold text-slate-800 text-sm mt-1">{type.name}</h4>
                            <p className="text-[11px] text-slate-400 mt-0.5">Allows up to <strong className="text-slate-600">{type.occupancy} guests</strong> safely.</p>
                          </div>

                          <div className="space-y-1.5 pt-2">
                            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Base Nightly tariff (₹)</label>
                            <input 
                              type="number" 
                              value={type.baseRate} 
                              onChange={(e) => {
                                const newVal = parseInt(e.target.value) || 0;
                                setEditableRoomTypes(prev => prev.map((t, idx) => idx === index ? { ...t, baseRate: newVal } : t));
                              }}
                              className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs font-mono font-bold focus:ring-1 focus:ring-emerald-500 font-semibold"
                            />
                          </div>

                          <div className="pt-2">
                            <span className="text-[9px] font-bold text-slate-500 uppercase block mb-1">Standard Perks:</span>
                            <div className="flex flex-wrap gap-1">
                              {type.amenities.map(a => (
                                <span key={a} className="bg-emerald-50 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded">{a}</span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-100 flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete the category "${type.name}"?`)) {
                                  setEditableRoomTypes(prev => prev.filter(t => t.id !== type.id));
                                  setSetupSuccessNotify(`Removed "${type.name}" from drafting queue. Click Save below to confirm.`);
                                  setTimeout(() => setSetupSuccessNotify(''), 5000);
                                }
                              }}
                              className="text-red-500 hover:text-red-700 hover:underline text-[10px] font-bold flex items-center gap-1 transition"
                            >
                              ✕ Delete Category
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* ADD NEW CATEGORY PANEL */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
                    <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5 border-b border-slate-250 pb-2">
                      <span className="text-emerald-600">✨</span> {language === 'hi' ? "नया कमरा श्रेणी जोड़ें" : "Add Brand New Room Category"}
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Category ID (Unique Slug) *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. royal-suite"
                          value={newCatId}
                          onChange={(e) => setNewCatId(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                          className="w-full bg-white border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500 font-mono"
                        />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Category Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Royal Club Suite"
                          value={newCatName}
                          onChange={(e) => setNewCatName(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Base Nightly Tariff (₹) *</label>
                        <input
                          type="number"
                          required
                          value={newCatRate}
                          onChange={(e) => setNewCatRate(parseInt(e.target.value) || 0)}
                          className="w-full bg-white border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500 font-mono font-bold"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Max Occupancy (Guests) *</label>
                        <select
                          value={newCatOccupancy}
                          onChange={(e) => setNewCatOccupancy(parseInt(e.target.value) || 2)}
                          className="w-full bg-white border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500"
                        >
                          <option value={1}>1 Guest</option>
                          <option value={2}>2 Guests</option>
                          <option value={3}>3 Guests</option>
                          <option value={4}>4 Guests</option>
                          <option value={6}>6 Guests (Family Suite)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Standard Perks (Comma Separated)</label>
                        <input
                          type="text"
                          placeholder="e.g. Free WiFi, LED TV, Mini Fridge, Bathtub"
                          value={newCatAmenities}
                          onChange={(e) => setNewCatAmenities(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Custom Image URL (Optional)</label>
                        <input
                          type="text"
                          placeholder="Leave blank for cozy default room picture"
                          value={newCatImageUrl}
                          onChange={(e) => setNewCatImageUrl(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!newCatId || !newCatName) {
                            alert("Please provide both Category ID and Name!");
                            return;
                          }
                          if (editableRoomTypes.some(t => t.id === newCatId)) {
                            alert(`Category with ID "${newCatId}" already exists. Please choose a different slug.`);
                            return;
                          }
                          const processedAmenities = newCatAmenities
                            .split(',')
                            .map(a => a.trim())
                            .filter(Boolean);
                          
                          const defaultImg = newCatImageUrl || "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=300&q=80";
                          
                          const categoryObj = {
                            id: newCatId,
                            name: newCatName,
                            occupancy: newCatOccupancy,
                            baseRate: newCatRate,
                            amenities: processedAmenities,
                            totalAvailable: 5,
                            imageUrl: defaultImg
                          };
                          
                          setEditableRoomTypes(prev => [...prev, categoryObj]);
                          
                          // Clear inputs
                          setNewCatId('');
                          setNewCatName('');
                          setSetupSuccessNotify(`Drafted category "${newCatName}". Remember to click SAVE below to commit all categories to memory!`);
                          setTimeout(() => setSetupSuccessNotify(''), 7000);
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded text-xs transition duration-200 shadow-sm"
                      >
                        + Add Category to Queue
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <button type="button" onClick={() => setSetupStep(1)} className="text-slate-500 underline font-semibold text-xs text-left">Back to Profile</button>
                    <button 
                      type="button" 
                      onClick={() => {
                        updateRoomTypes(editableRoomTypes);
                        setSetupSuccessNotify("Tariff configurations stored successfully! Now mapping specific floor room units.");
                        setTimeout(() => setSetupSuccessNotify(''), 5000);
                        setSetupStep(3);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-6 rounded-lg transition text-xs shadow-md inline-flex items-center gap-1"
                    >
                      Save Tariffs & Proceed <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: ROOM MATRIX */}
              {setupStep === 3 && (
                <div className="space-y-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                    <h3 className="font-bold text-slate-800 text-xs">Step 3: Mappings Rooms & Floors Matrix</h3>
                    <p className="text-slate-500 text-[11px]">Deploy specific room numbers on the checkin ledger sheet. Link room keys to category licenses initialized in Step 2.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Add Room Form */}
                    <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
                      <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1 border-b border-slate-100 pb-2">
                        <PlusCircle className="w-4 h-4 text-emerald-600" /> Map / Install New Room Unit
                      </h4>
                      <div className="space-y-3.5 text-xs">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Room Key / Number *</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="e.g. 106, 204, 305" 
                            value={newRoomNo} 
                            onChange={(e) => setNewRoomNo(e.target.value)} 
                            className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Room Type Classification *</label>
                          <select 
                            value={newRoomTypeId} 
                            onChange={(e) => setNewRoomTypeId(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500"
                          >
                            {roomTypes.map(type => (
                              <option key={type.id} value={type.id}>{type.name} (Max {type.occupancy} px)</option>
                            ))}
                          </select>
                        </div>

                        <button 
                          type="button" 
                          onClick={() => {
                            if (!newRoomNo) {
                              alert("Specify a room number to map!");
                              return;
                            }
                            addCustomRoom(newRoomNo, newRoomTypeId);
                            setNewRoomNo('');
                            setSetupSuccessNotify(`Successfully mapped Room ${newRoomNo} under classification!`);
                            setTimeout(() => setSetupSuccessNotify(''), 5000);
                          }}
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded text-xs transition"
                        >
                          Map Room to PMS Ledger
                        </button>
                      </div>
                    </div>

                    {/* Rooms List Grid */}
                    <div className="lg:col-span-7 space-y-3">
                      <h4 className="font-bold text-slate-800 text-xs">Currently Cataloged Floor Units ({rooms.length} Rooms mapped)</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {rooms.map((room) => {
                          const matchedType = roomTypes.find(t => t.id === room.typeId);
                          return (
                            <div key={room.roomNo} className="relative group bg-slate-50 border border-slate-200 rounded-xl p-3 text-center space-y-1 hover:border-red-200 transition">
                              <button
                                type="button"
                                title="Delete Room"
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete Room Unit ${room.roomNo}?`)) {
                                    deleteCustomRoom(room.roomNo);
                                    setSetupSuccessNotify(`Room Unit ${room.roomNo} successfully removed from inventory ledger!`);
                                    setTimeout(() => setSetupSuccessNotify(''), 5000);
                                  }
                                }}
                                className="absolute top-1 right-1 opacity-50 hover:opacity-100 text-red-500 font-bold text-[10px] w-5 h-5 flex items-center justify-center rounded-full hover:bg-red-50 transition"
                              >
                                ✕
                              </button>
                              <span className="text-sm font-bold text-slate-800 block font-mono">Room {room.roomNo}</span>
                              <span className="bg-emerald-100 text-emerald-800 text-[8px] font-bold px-1.5 py-0.5 rounded block uppercase tracking-wider truncate mb-1">
                                {matchedType ? matchedType.name : room.typeId}
                              </span>
                              <div className="flex items-center justify-center gap-1 text-[9px] text-slate-500 mt-1">
                                <span className={`w-1.5 h-1.5 rounded-full ${
                                  room.status === 'Available' ? 'bg-emerald-500' : 'bg-red-400'
                                }`} />
                                <span>{room.status}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <button type="button" onClick={() => setSetupStep(2)} className="text-slate-500 underline font-semibold text-xs">Back to Tariffs</button>
                    <button 
                      type="button" 
                      onClick={() => {
                        setSetupSuccessNotify("Bed mapping completed! Now registering administrative staff & payroll keys.");
                        setTimeout(() => setSetupSuccessNotify(''), 5000);
                        setSetupStep(4);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-6 rounded-lg transition text-xs shadow-md inline-flex items-center gap-1"
                    >
                      Advance to Roster <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: STAFFING */}
              {setupStep === 4 && (
                <div className="space-y-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                    <h3 className="font-bold text-slate-800 text-xs">Step 4: Register Staff Desk & Salaries</h3>
                    <p className="text-slate-500 text-[11px]">Define payroll tiers and add administrative workers, housekeeping and restaurant chefs to coordinate daily tasks.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Add Staff Form */}
                    <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
                      <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1 border-b border-slate-100 pb-2">
                        <UserCheck className="w-4 h-4 text-emerald-600" /> Enroll New Staff Member
                      </h4>
                      <div className="space-y-3.5 text-xs">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Staff Name (कर्मचारी नाम) *</label>
                          <input 
                            type="text" 
                            required 
                            placeholder="e.g. Ramesh Devgan" 
                            value={newStaffName} 
                            onChange={(e) => setNewStaffName(e.target.value)} 
                            className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Role / Responsibility *</label>
                          <select 
                            value={newStaffRole} 
                            onChange={(e) => setNewStaffRole(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500"
                          >
                            <option value="Front Desk Executive">Front Desk Manager / Executive</option>
                            <option value="Housecleaning Expert">Housecleaning Coordinator</option>
                            <option value="Executive Kitchen Chef">Kitchen chef / KOT cook</option>
                            <option value="Laundry Operator">Contractor Laundry Operator</option>
                            <option value="Night Watch Guard">Security Guide / Guard</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Monthly Base Salary (₹) *</label>
                          <input 
                            type="number" 
                            required 
                            value={newStaffSalary} 
                            onChange={(e) => setNewStaffSalary(parseInt(e.target.value) || 0)} 
                            className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>

                        <button 
                          type="button" 
                          onClick={() => {
                            if (!newStaffName) {
                              alert("Specify worker name!");
                              return;
                            }
                            addCustomStaff(newStaffName, newStaffRole, newStaffSalary);
                            setNewStaffName('');
                            setSetupSuccessNotify(`Successfully enrolled ${newStaffName} inside Front Office payroll system!`);
                            setTimeout(() => setSetupSuccessNotify(''), 5000);
                          }}
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded text-xs transition"
                        >
                          Enroll Member to Shift List
                        </button>
                      </div>
                    </div>

                    {/* Payroll Roster Scroll */}
                    <div className="lg:col-span-7 space-y-3">
                      <h4 className="font-bold text-slate-800 text-xs">Payroll Members ({staff.length} Active shift roster indices)</h4>
                      <div className="space-y-3">
                        {staff.map((member) => (
                          <div key={member.id} className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex justify-between items-center">
                            <div>
                              <span className="bg-slate-200 text-slate-700 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">{member.id}</span>
                              <span className="font-bold text-slate-800 text-sm ml-2">{member.name}</span>
                              <p className="text-[10px] text-slate-400 mt-0.5">Role responsibility: <strong className="text-slate-600">{member.role}</strong></p>
                            </div>
                            <div className="text-right">
                              <span className="font-bold font-mono text-emerald-700 block">₹{member.salary}/mo</span>
                              <span className="text-[9px] text-slate-500 font-medium">Pay Status: {member.status}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <button type="button" onClick={() => setSetupStep(3)} className="text-slate-500 underline font-semibold text-xs">Back to Inventory</button>
                    <button 
                      type="button" 
                      onClick={() => {
                        setSetupSuccessNotify("Staff records initialized! Launching Channel widget integrators.");
                        setTimeout(() => setSetupSuccessNotify(''), 5000);
                        setSetupStep(5);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-6 rounded-lg transition text-xs shadow-md inline-flex items-center gap-1"
                    >
                      Configure Widgets <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 5: WIDGET INTEGRATION */}
              {setupStep === 5 && (
                <div className="space-y-6">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                    <h3 className="font-bold text-slate-800 text-xs">Step 5: Direct Channel Online Booking Integration</h3>
                    <p className="text-slate-500 text-[11px]">Allow guests to reserve bed assets or upload check-in credentials. Your auto-generated widgets integrate with any B2C website or CMS framework.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3.5">
                      <Globe className="w-8 h-8 text-emerald-600" />
                      <h4 className="font-bold text-slate-800 text-sm">Self-service Booking Link</h4>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        Send this direct URL sequence to WhatsApp guests, include it in email headers, or link it on Instagram. Guests can pick dates, room classifications, and confirm check-ins seamlessly.
                      </p>
                      <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center text-[10px] font-mono select-all">
                        <span>/hotel/{currentHotel.code}</span>
                        <span className="bg-emerald-50 text-emerald-800 px-1 py-0.5 rounded text-[8px] font-bold">LIVE BOOKING URL</span>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3.5">
                      <Code className="w-8 h-8 text-emerald-600" />
                      <h4 className="font-bold text-slate-800 text-sm">HTML IFrame Embedding Shortcode</h4>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        Copy this snippet straight to WordPress code block or static sites. Ensures full screen fluid responsiveness and secure sandboxed client camera access during remote Aadhaar scans.
                      </p>
                      <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center text-[9px] font-mono select-all">
                        <textarea readOnly value={`<iframe src="${window.location.origin}/hotel/${currentHotel.code}" width="100%" height="750px" style="border:none;border-radius:12px;"></iframe>`} className="w-full bg-transparent resize-none h-12 focus:outline-none text-[8.5px] leading-tight" />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <button type="button" onClick={() => setSetupStep(4)} className="text-slate-500 underline font-semibold text-xs">Back to Staff</button>
                    <button 
                      type="button" 
                      onClick={() => {
                        setSetupSuccessNotify("Channel links verified! Ready for final roll-out.");
                        setTimeout(() => setSetupSuccessNotify(''), 5000);
                        setSetupStep(6);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-6 rounded-lg transition text-xs shadow-md inline-flex items-center gap-1"
                    >
                      Verify roll-out <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 6: FINALIZE */}
              {setupStep === 6 && (
                <div className="text-center py-6 max-w-xl mx-auto space-y-5">
                  <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-800">Setup Verified & Cloud Registry Synced!</h3>
                    <p className="text-slate-500 text-xs">Your specific hotel calibration sequence is complete under the DS Group SaaS ecosystem.</p>
                  </div>

                  <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 text-left text-xs text-slate-600 space-y-2.5 font-sans">
                    <p className="font-bold text-center border-b border-slate-200 pb-1 text-[11px] uppercase tracking-wider text-slate-700">Deploy Summary list</p>
                    <div className="space-y-1.5 font-semibold">
                      <p className="flex justify-between"><span>Property Active:</span> <strong className="font-mono text-emerald-700">{currentHotel.name} ({currentHotel.city})</strong></p>
                      <p className="flex justify-between"><span>Total Room Inventory:</span> <strong className="font-mono text-emerald-700">{rooms.length} Units Mapped</strong></p>
                      <p className="flex justify-between"><span>Active PMS Operators:</span> <strong className="font-mono text-emerald-700">{staff.length} shift roster indices</strong></p>
                      <p className="flex justify-between"><span>Standard Pricing ranges:</span> <strong className="font-mono text-emerald-700">₹{Math.min(...roomTypes.map(t=>t.baseRate))} to ₹{Math.max(...roomTypes.map(t=>t.baseRate))} per night</strong></p>
                      <p className="flex justify-between"><span>Channel Integrations:</span> <strong className="font-mono text-emerald-700 font-normal">Aadhaar scan compliant URL deployed</strong></p>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-center gap-3">
                    <button type="button" onClick={() => setSetupStep(5)} className="text-slate-500 hover:text-slate-700 text-xs font-semibold py-2 px-4 border border-slate-200 rounded">Back to Integrations</button>
                    <button 
                      type="button"
                      onClick={() => {
                        setActiveTab('overview');
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-6 rounded-lg text-xs shadow-md transition-all duration-200 hover:scale-[1.02] flex items-center gap-1.5"
                    >
                      <PlayCircle className="w-4 h-4 text-emerald-200" /> Compile Setup & Unleash Admin Control Room!
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* 0. DS GROUP PORTFOLIO HQ TAB */}
        {activeTab === 'group_hq' && (
          <div className="space-y-6">
            
            {/* Enterprise Header Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl border border-emerald-900/30 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 blur-xl pointer-events-none translate-x-12 translate-y-12">
                <Building className="w-96 h-96 text-emerald-400" />
              </div>
              <div className="relative z-10 space-y-3">
                <span className="bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest border border-emerald-500/30">
                  🛡️ DS GROUP ENTERPRISE SUITE
                </span>
                <h2 className="text-xl md:text-3xl font-bold tracking-tight font-heading">
                  DS Group Hospitality HQ Portfolio Control
                </h2>
                <p className="text-xs md:text-sm text-slate-300 max-w-2xl leading-relaxed">
                  Consolidated multi-property operational headquarters. Track daily cash flows, instant eKYC status registers, and audit kitchen/service lines across standard luxury properties on a centralized cloud ledger.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 text-[10px] md:text-xs">
                  <span className="bg-slate-800/80 text-slate-300 px-3 py-1 rounded-lg border border-slate-700/50 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Nationwide Network
                  </span>
                  <span className="bg-slate-800/80 text-slate-300 px-3 py-1 rounded-lg border border-slate-700/50 flex items-center gap-1">
                    <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp & Paperless eKYC Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Consolidated High-level KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 border border-slate-150 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">DS Group Licensed Properties</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-slate-800">{hotels.length} Properties</span>
                <span className="text-[10px] text-emerald-600 block font-semibold">● 100% Online & Live</span>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-150 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Consolidated Cash Intake</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-emerald-700">
                  ₹{bookings.reduce((sum, b) => sum + b.charges.grandTotal, 0).toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 block">Across luxury guest stays</span>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-150 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Group-wide Active Guests</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-blue-700">
                  {bookings.filter(b => b.status === 'CheckedIn').length} Active
                </span>
                <span className="text-[10px] text-slate-500 block">Currently Checked-In</span>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-150 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">eKYC Compliance Index</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-indigo-700">
                  {Math.round((bookings.filter(b => b.ekycStatus === 'Verified').length / bookings.length) * 100) || 100}%
                </span>
                <span className="text-[10px] text-slate-500 block">Aadhaar & Passport secure</span>
              </div>
            </div>

            {/* Live Property Matrix Cards */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Active DS Group Hospitality Network</h3>
                  <p className="text-slate-400 text-[10px]">Real-time operational dashboard for each hotel property. Click and switch properties instantly.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem('tp_hotels');
                    localStorage.removeItem('tp_bookings');
                    window.location.reload();
                  }}
                  className="text-slate-500 hover:text-red-600 border border-slate-200 bg-white hover:bg-red-50 text-[10px] font-semibold py-1 px-2.5 rounded-lg flex items-center gap-1 transition"
                  title="Wipe previous cached data and restore clean luxury group demo suite metrics"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Cache To Defaults
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hotels.map((h) => {
                  const hotelBks = bookings.filter(b => b.hotelCode === h.code);
                  const stays = hotelBks.filter(b => b.status === 'CheckedIn');
                  const checkins = stays.length;
                  const confirmed = hotelBks.filter(b => b.status === 'Confirmed').length;
                  const totalHotelRevenue = hotelBks.reduce((sum, b) => sum + b.charges.grandTotal, 0);
                  const isCurrent = currentHotel.code === h.code;

                  return (
                    <div 
                      key={h.code} 
                      className={`rounded-xl p-4 md:p-5 border bg-white transition hover:shadow-md space-y-4 relative ${
                        isCurrent ? 'border-emerald-500 ring-1 ring-emerald-500/20 shadow-sm' : 'border-slate-150'
                      }`}
                    >
                      {isCurrent && (
                        <span className="absolute top-4 right-4 bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono font-bold text-[8px] px-2 py-0.5 rounded-full uppercase">
                          Currently Inspecting Desk
                        </span>
                      )}

                      <div className="flex gap-3 items-start">
                        <div className="p-2 bg-slate-50 rounded-lg text-slate-700 font-bold border border-slate-100 uppercase font-mono text-[10px]">
                          🏨 {h.city.substring(0,3)}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-xs md:text-sm leading-tight">{h.name}</h4>
                          <span className="text-[9px] text-slate-400 block mt-0.5">Hotel Code: <code className="font-mono text-[10px] text-slate-600">{h.code}</code></span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 bg-slate-50/50 p-2.5 border border-slate-100 rounded-lg text-center font-mono">
                        <div>
                          <span className="text-[8px] uppercase font-bold text-slate-400 block">Stays</span>
                          <span className="text-xs md:text-sm font-bold text-slate-700">{checkins} Live</span>
                        </div>
                        <div>
                          <span className="text-[8px] uppercase font-bold text-slate-400 block">Pending</span>
                          <span className="text-xs md:text-sm font-bold text-amber-700">{confirmed} Booked</span>
                        </div>
                        <div>
                          <span className="text-[8px] uppercase font-bold text-slate-400 block">Revenue</span>
                          <span className="text-xs md:text-sm font-bold text-emerald-700">₹{totalHotelRevenue.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1">
                        <div>
                          <span className="block">📧 {h.email}</span>
                          <span className="block mt-0.5">📞 {h.phone}</span>
                        </div>
                        
                        <div className="flex gap-1.5">
                          {!isCurrent ? (
                            <button
                              type="button"
                              onClick={() => {
                                setCurrentHotelByCode(h.code);
                                setActiveTab('overview');
                              }}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1 px-3 rounded-lg text-[10.5px] transition"
                            >
                              Switch to This PMS Desk 🔌
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setActiveTab('overview')}
                              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-1 px-3 rounded-lg text-[10.5px] transition border border-slate-200"
                            >
                              Inspect Desk Dashboard 🔍
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Form to Onboard New Group Property */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              
              {/* Form panel */}
              <div className="bg-white rounded-xl p-5 border border-slate-150 shadow-sm space-y-4 lg:col-span-7">
                <div className="border-b border-slate-100 pb-2.5">
                  <h3 className="font-bold text-slate-800 text-xs md:text-sm">🏢 Add New Resort / Property to DS Group Hospitality Panel</h3>
                  <p className="text-slate-400 text-[9.5px]">Expand operations by onboarding new franchise hotels instantly with secure eKYC support.</p>
                </div>

                {onboardSuccessMsg && (
                  <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-lg p-3 text-xs font-semibold leading-relaxed">
                    🎉 {onboardSuccessMsg}
                  </div>
                )}

                <form onSubmit={(e) => {
                  e.preventDefault();
                  if (!onboardName || !onboardCity || !onboardEmail || !onboardPhone) {
                    alert("Please fill in essential fields (Name, City, Email, Phone)");
                    return;
                  }
                  const code = addOnboardedHotel(onboardName, onboardCity, onboardPhone, onboardEmail, onboardGst);
                  setOnboardSuccessMsg(`Successfully onboarded "${onboardName}"! Assigned system code "${code}". Switch to its PMS panel inside the properties grid or top selectors.`);
                  setOnboardName('');
                  setOnboardCity('');
                  setOnboardPhone('');
                  setOnboardEmail('');
                  setOnboardGst('');
                  setTimeout(() => setOnboardSuccessMsg(''), 6000);
                }} className="space-y-3.5 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Property Name *</label>
                      <input
                        type="text"
                        required
                        value={onboardName}
                        onChange={(e) => setOnboardName(e.target.value)}
                        placeholder="e.g. Namah Premium Club, Corbett"
                        className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">City *</label>
                      <input
                        type="text"
                        required
                        value={onboardCity}
                        onChange={(e) => setOnboardCity(e.target.value)}
                        placeholder="e.g. Nainital"
                        className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Reservation Email Address *</label>
                      <input
                        type="email"
                        required
                        value={onboardEmail}
                        onChange={(e) => setOnboardEmail(e.target.value)}
                        placeholder="reservations@dsgroup.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Contact Phone Number *</label>
                      <input
                        type="text"
                        required
                        value={onboardPhone}
                        onChange={(e) => setOnboardPhone(e.target.value)}
                        placeholder="+91 9988XXXXXX"
                        className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">GSTIN Identification Number</label>
                      <span className="text-[8px] text-slate-400">15-digit Tax Index alpha-numeric</span>
                    </div>
                    <input
                      type="text"
                      value={onboardGst}
                      onChange={(e) => setOnboardGst(e.target.value)}
                      placeholder="e.g. 05AAAAA5555G1Z9"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500 font-mono uppercase"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-900 text-white font-bold py-2 px-4 rounded-lg hover:bg-slate-800 transition shadow text-xs mt-2"
                  >
                    Onboard New Enterprise Property 🚀
                  </button>
                </form>
              </div>

              {/* Enterpise AI Auditor panel */}
              <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 shadow-md space-y-4 lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="border-b border-slate-800 pb-2.5">
                    <h3 className="font-bold text-slate-100 text-xs md:text-sm flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                      DS Group Enterprise AI Auditor
                    </h3>
                    <p className="text-slate-400 text-[9.5px] mt-0.5">centralized smart corporate analytics agent.</p>
                  </div>

                  <div className="space-y-2 mt-4">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Query Selection</label>
                    <select
                      value={corpAiQuestion}
                      onChange={(e) => setCorpAiQuestion(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="Which property is performing best?">Which property is performing best?</option>
                      <option value="Give me a financial comparison.">Give me a financial comparison.</option>
                      <option value="Are there any pending eKYC alerts?">Are there any pending eKYC alerts?</option>
                      <option value="Generate enterprise performance review draft.">Generate enterprise performance review draft.</option>
                    </select>

                    <button
                      type="button"
                      onClick={handleAskCorpAi}
                      disabled={corpAiLoading}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold py-1.5 px-3 rounded text-[11px] transition shadow flex items-center justify-center gap-2"
                    >
                      {corpAiLoading ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Analyzing Consolidated State ledger...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                          Trigger Corporate State Audit
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4 bg-slate-950/80 border border-slate-800 rounded-lg p-3 min-h-[140px] text-xs leading-relaxed font-serif text-slate-300">
                    {corpAiAnswer ? (
                      <p className="whitespace-pre-line text-slate-200">{corpAiAnswer}</p>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-500 h-full py-8 text-center">
                        <Building className="w-6 h-6 mb-1 opacity-20 text-emerald-400" />
                        <span className="font-mono text-[10px]">Ready for Audit Query</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-[9px] text-slate-500 text-center uppercase tracking-widest pt-2 border-t border-slate-800 font-mono">
                  DS Group Multi-hotel Audit Suite • v4.2
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Occupancy Rate</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-emerald-700">{occupancyRate}%</span>
                <span className="text-[10px] text-slate-500 block">{occupiedRoomsCount} / {totalRoomsCount} rooms occupied</span>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Today Cashflow</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-emerald-700">₹{todayRevenue}</span>
                <span className="text-[10px] text-slate-500 block">Room charges + Restro thalis</span>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Dirty Housekeeping</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-amber-600">{pendingHousekeeping} rooms</span>
                <span className="text-[10px] text-slate-500 block">Needs quick cleaning</span>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Active Stays Info</span>
                <span className="text-xl md:text-2xl font-bold font-mono text-slate-800">{activeStays.length} occupied</span>
                <span className="text-[10px] text-slate-500 block">{activeConfirmed.length} pending checkins today</span>
              </div>
            </div>

            {/* Main Reservation list */}
            <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800 text-sm">
                  आरक्षण बुकिंग फ़ीड (Property Reservation Feed)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Confirmed', 'CheckedIn', 'CheckedOut'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setBookingFilter(f as any)}
                      className={`px-3 py-1 rounded text-[10px] font-semibold ${
                        bookingFilter === f ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search reservations by guest name or mobile number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-9 pr-4 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              {/* Bookings Feed Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                      <th className="py-2.5 px-3">Booking ID</th>
                      <th className="py-2.5 px-3">Guest Details</th>
                      <th className="py-2.5 px-3">Room / Dates</th>
                      <th className="py-2.5 px-3">E-KYC Status</th>
                      <th className="py-2.5 px-3">Total Cost</th>
                      <th className="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-[11px]">
                    {hotelBookings
                      .filter(b => bookingFilter === 'All' ? true : b.status === bookingFilter)
                      .filter(b => b.guestName.toLowerCase().includes(searchQuery.toLowerCase()) || b.guestMobile.includes(searchQuery))
                      .map((book) => (
                        <tr key={book.id} className="hover:bg-slate-50/50">
                          <td className="py-3 px-3 font-mono font-bold text-slate-800">
                            {book.id}
                            <span className="block text-[8px] text-slate-400 font-sans uppercase font-bold">{book.source}</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className="font-bold text-slate-800 block">{book.guestName}</span>
                            <span className="text-slate-500 block">{book.guestMobile}</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className="font-semibold text-slate-700 block">
                              Rm {book.roomNo || 'Pending'} <span className="text-[9px] font-normal text-slate-400">({book.roomType})</span>
                            </span>
                            <span className="text-slate-500 block text-[9px]">{book.checkInDate} to {book.checkOutDate}</span>
                          </td>
                          <td className="py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              book.ekycStatus === 'Verified' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                            }`}>
                              {book.ekycStatus === 'Verified' ? '✓ Checked eKYC' : '⚠ Missing ID'}
                            </span>
                          </td>
                          <td className="py-3 px-3 font-semibold text-slate-700">
                            ₹{book.charges.grandTotal}
                          </td>
                          <td className="py-3 px-3 text-right">
                            {book.status === 'Confirmed' && (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedBookingForCheckin(book);
                                  setActiveTab('checkin');
                                }}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-1 px-2.5 rounded text-[10px] shadow-sm"
                              >
                                Rapid 1-M CheckIn
                              </button>
                            )}

                            {book.status === 'CheckedIn' && (
                              <button
                                type="button"
                                onClick={() => executeCheckoutInvoicePrint(book)}
                                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-1 px-2.5 rounded text-[10px] shadow-sm flex items-center gap-1 ml-auto"
                              >
                                <Printer className="w-3 h-3 text-emerald-400" /> Checkout & E-Bill
                              </button>
                            )}

                            {book.status === 'CheckedOut' && (
                              <span className="text-slate-400 italic font-semibold">✓ Completed Checkout</span>
                            )}
                          </td>
                        </tr>
                      ))}

                    {hotelBookings.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-slate-400">
                          इस होटल के लिए कोई बुकिंग उपलब्ध नहीं है। कृपया डायरेक्ट वेब विजेट पर बुकिंग करें।
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. FRONT DESK & E-KYC TAB */}
        {activeTab === 'checkin' && (
          <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-sm">
                1-मिनट क्विक आगमन स्कैनर (1-Minute Quick Check-In & OCR ID Scan Simulator)
              </h3>
              <p className="text-slate-500 text-[10px] mt-1">
                Select an arriving reservation with offline or direct source to simulate high-speed OCR card scanning & eKYC verification.
              </p>
            </div>

            {selectedBookingForCheckin ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* ID Scanner Controls */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Choose KYC ID Proof Type</label>
                    <select
                      value={idType}
                      onChange={(e) => {
                        setIdType(e.target.value);
                        setScanDone(false);
                      }}
                      className="w-full bg-white border border-slate-300 rounded p-2 text-xs font-semibold"
                    >
                      <option value="Aadhaar Card">Aadhaar Card (UIDAI Verified)</option>
                      <option value="Passport">Passport (International Travel ID)</option>
                      <option value="Driving License">Driving License (State Transport)</option>
                    </select>
                  </div>

                  {/* Simulator Device Camera Box */}
                  <div className="border-2 border-dashed border-slate-300 rounded-lg aspect-video flex flex-col items-center justify-center bg-slate-900 text-slate-300 relative overflow-hidden">
                    {scanning ? (
                      <div className="flex flex-col items-center gap-2">
                        <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
                        <span className="text-[10px] font-mono animate-pulse">scanning secure chip OCR card...</span>
                      </div>
                    ) : scanDone && capturedPhoto ? (
                      <div className="absolute inset-0 flex flex-col justify-between p-3 bg-slate-950/80 text-white font-mono text-[9px]">
                        <div className="flex justify-between">
                          <span className="text-emerald-400">✓ KYC ENCRYPTED</span>
                          <span>UIDAI RESP: 200 OK</span>
                        </div>
                        <div className="flex gap-3 items-center">
                          <img src={capturedPhoto} alt="ID card scan" className="w-12 h-12 rounded object-cover border border-slate-700" />
                          <div>
                            <p className="font-bold text-emerald-300">{selectedBookingForCheckin.guestName}</p>
                            <p>DOC NO: {idNumber}</p>
                            <p>ISSUED: GOVERNMENT OF INDIA</p>
                          </div>
                        </div>
                        <span className="text-[8px] text-slate-500 truncate">SHA256: 0184afbc8...</span>
                      </div>
                    ) : (
                      <div className="text-center space-y-2 p-4">
                        <Camera className="w-10 h-10 text-slate-500 mx-auto" />
                        <p className="text-[10px] font-semibold text-slate-400">Camera scanning sandbox ready</p>
                        <button
                          type="button"
                          onClick={handleIdScanSimulation}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-1.5 px-4 rounded shadow-sm text-[10px]"
                        >
                          Simulate Camera Shot
                        </button>
                      </div>
                    )}
                  </div>

                  {scanDone && (
                    <div className="bg-emerald-50 border border-emerald-100 p-3 rounded text-emerald-800 space-y-1">
                      <p className="font-bold">E-KYC SUCCESSFUL!</p>
                      <p className="text-[10px]">Recognised Name: <b>{selectedBookingForCheckin.guestName}</b></p>
                      <p className="text-[10px]">Govt Document Number: <b>{idNumber}</b></p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBookingForCheckin(null);
                        setScanDone(false);
                      }}
                      className="w-1/2 bg-slate-200 text-slate-800 py-2 rounded text-xs font-semibold"
                    >
                      Cancel Checkin
                    </button>
                    <button
                      type="button"
                      onClick={handleCompleteCheckIn}
                      className="w-1/2 bg-slate-900 hover:bg-slate-800 text-emerald-400 py-2 rounded text-xs font-bold shadow-sm"
                      disabled={!scanDone}
                    >
                      Confirm Guest Arrival (Allocation)
                    </button>
                  </div>
                </div>

                {/* Booking details info strip */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-slate-800 uppercase tracking-widest text-[10px] border-b border-slate-100 pb-2">Guest Assignment Properties</h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-y-2">
                      <span className="text-slate-400">Guest Name:</span> <span className="font-bold">{selectedBookingForCheckin.guestName}</span>
                      <span className="text-slate-400">Booking Source:</span> <span className="font-bold text-emerald-600">{selectedBookingForCheckin.source}</span>
                      <span className="text-slate-400">Room Requested:</span> <span className="font-bold">{selectedBookingForCheckin.roomType}</span>
                      <span className="text-slate-400">Stay Duration:</span> <span className="font-bold">{selectedBookingForCheckin.checkInDate} to {selectedBookingForCheckin.checkOutDate}</span>
                      <span className="text-slate-400">Grand Total Invoice:</span> <span className="font-bold text-slate-800">₹{selectedBookingForCheckin.charges.grandTotal}</span>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-blue-800 text-[10px] leading-relaxed">
                      💡 <b>Auto Room Allocation</b> is in progress. The system will automatically select the first available vacant <b>{selectedBookingForCheckin.roomType}</b> and mark it as Occupied once arrivals are confirmed.
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="font-semibold text-slate-700">Pending Bookings Awaiting FrontDesk Arrival Checkin:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {hotelBookings.filter(b => b.status === 'Confirmed').map((book) => (
                    <div key={book.id} className="bg-slate-50 hover:bg-slate-100 p-4 rounded-xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between font-bold">
                          <span>{book.guestName}</span>
                          <span className="text-emerald-700">{book.id}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">Requested Room: {book.roomType}</p>
                        <p className="text-[10px] text-slate-500">Dates: {book.checkInDate} to {book.checkOutDate}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBookingForCheckin(book)}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-1.5 rounded"
                      >
                        Start Digital eKYC CheckIn
                      </button>
                    </div>
                  ))}

                  {hotelBookings.filter(b => b.status === 'Confirmed').length === 0 && (
                    <div className="col-span-2 text-center py-6 text-slate-400 font-semibold border-2 border-dashed border-slate-200 rounded-xl">
                      ✓ No arrivals waiting code eKYC. Create a booking in Guest Booking tab first!
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. CALENDAR & ROOM STATUS TAB */}
        {activeTab === 'calendar' && (
          <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex justify-between items-center flex-wrap gap-2">
              <div>
                <h3 className="font-bold text-slate-800 text-sm">
                  लाइव कमरा स्थिति और हाउसकीपिंग (Live Room Matrix & Cleaning Status)
                </h3>
                <p className="text-slate-400 text-[10px] mt-0.5">Track vacant/occupied rooms, trigger maintenance, and log cleaning progress.</p>
              </div>
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-2 rounded-full">● Vacant</span>
                <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-rose-700 bg-rose-50 px-2 rounded-full">● Occupied</span>
                <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-slate-700 bg-slate-50 px-2 rounded-full">● Repair</span>
              </div>
            </div>

            {/* Inline Quick Add/Delete Units Support */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <p className="font-bold text-slate-700 flex items-center gap-1">
                  🔑 {language === 'hi' ? "त्वरित नया कमरा जोड़ें" : "Quick Add New Room Unit"}
                </p>
                <p className="text-[10px] text-slate-400">Add physical rooms to selected category on-the-fly.</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <input 
                  type="text" 
                  placeholder={language === 'hi' ? "उदा. 104" : "e.g. 104"}
                  value={liveRoomNo}
                  onChange={(e) => setLiveRoomNo(e.target.value.replace(/[^0-9a-zA-Z-]/g, ''))}
                  className="bg-white border border-slate-200 rounded px-2 py-1 text-xs font-mono font-bold w-20 focus:ring-1 focus:ring-emerald-500"
                />
                <select
                  value={liveRoomTypeId}
                  onChange={(e) => setLiveRoomTypeId(e.target.value)}
                  className="bg-white border border-slate-200 rounded px-2 py-1 text-xs focus:ring-1 focus:ring-emerald-500"
                >
                  {roomTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.name} (₹{type.baseRate})</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    if (!liveRoomNo.trim()) {
                      alert(language === 'hi' ? "कृपया कमरा नंबर अंकित करें।" : "Please enter a valid room number!");
                      return;
                    }
                    if (rooms.some(r => r.roomNo === liveRoomNo.trim())) {
                      alert(language === 'hi' ? `कमरा नंबर ${liveRoomNo} पहले से ही उपलब्ध है!` : `Room number ${liveRoomNo} already exists!`);
                      return;
                    }
                    addCustomRoom(liveRoomNo.trim(), liveRoomTypeId);
                    setLiveRoomNo('');
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1 rounded text-xs transition duration-200 shadow-sm"
                >
                  {language === 'hi' ? "+ कमरा जोड़ें" : "+ Add Unit"}
                </button>
              </div>
            </div>

            {/* Room Matrix Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {rooms.map((room) => {
                const roomType = roomTypes.find(r => r.id === room.typeId);
                const isOccupied = room.status === 'Occupied';
                const isMaintenance = room.status === 'Maintenance';
                
                return (
                  <div key={room.roomNo} className="relative group bg-white rounded-xl border border-slate-200 outline-none p-3 shadow-sm flex flex-col justify-between space-y-3 hover:shadow-md transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-800 text-lg">Rm {room.roomNo}</span>
                          <button
                            type="button"
                            title="Delete Room"
                            onClick={() => {
                              if (confirm(language === 'hi' ? `क्या आप वाकई कमरा ${room.roomNo} को स्थायी रूप से हटाना चाहते हैं?` : `Are you sure you want to delete Room ${room.roomNo}?`)) {
                                deleteCustomRoom(room.roomNo);
                              }
                            }}
                            className="bg-red-50 text-red-500 hover:bg-red-100 font-bold text-[9px] w-4 h-4 flex items-center justify-center rounded transition"
                          >
                            ✕
                          </button>
                        </div>
                        <p className="text-[9px] text-slate-400 capitalize">{roomType?.name}</p>
                      </div>
                      <span className={`w-2.5 h-2.5 rounded-full ${
                        isOccupied ? 'bg-rose-500' : (isMaintenance ? 'bg-slate-400' : 'bg-emerald-500')
                      }`} />
                    </div>

                    <div className="space-y-1.5 border-t border-slate-100 pt-2 text-[10px]">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Status:</span>
                        <span className={`font-semibold ${isOccupied ? 'text-rose-600' : 'text-emerald-600'}`}>
                          {room.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Clean:</span>
                        <select
                          value={room.housekeeping}
                          onChange={(e) => updateHousekeeping(room.roomNo, e.target.value as any)}
                          className="bg-slate-100 border border-slate-200 rounded p-0.5 text-[9px] font-medium focus:outline-none"
                        >
                          <option value="Clean">Clean</option>
                          <option value="Dirty">Dirty</option>
                          <option value="In Progress">In-Progress</option>
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. KITCHEN F&B TAB */}
        {activeTab === 'kitchen' && (
          <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-800 text-sm">
                  F&B रेस्टोरेंट रूम सर्विस (F&B Restaurant Room Service Hub)
                </h3>
                <p className="text-slate-400 text-[10px]">Post direct meal orders to checked-in guest checkout invoices.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Order form */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px] border-b border-slate-200 pb-2">
                  नया रेस्टोरेंट आर्डर जोड़ें (Post Meal Order)
                </h4>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-slate-500 font-semibold uppercase tracking-widest text-[9px]">Select Occupied Room *</label>
                    <select
                      value={selectedBookingForFood}
                      onChange={(e) => setSelectedBookingForFood(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded p-2 text-xs font-semibold"
                    >
                      <option value="">-- Choose active room --</option>
                      {activeStays.map((b) => (
                        <option key={b.id} value={b.id}>Room {b.roomNo} - {b.guestName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-500 font-semibold uppercase tracking-widest text-[9px]">Food/Beverage Item *</label>
                    <select
                      value={orderItem}
                      onChange={(e) => {
                        const item = e.target.value;
                        setOrderItem(item);
                        if (item.includes("Combo")) {
                          setOrderPrice(250);
                        } else if (item.includes("Thali")) {
                          setOrderPrice(400);
                        } else if (item.includes("Masala")) {
                          setOrderPrice(600);
                        } else {
                          setOrderPrice(50);
                        }
                      }}
                      className="w-full bg-white border border-slate-300 rounded p-2 text-xs font-semibold"
                    >
                      <option value="Paneer Tikka Roti Combo">Paneer Tikka Roti Combo (₹250)</option>
                      <option value="South Indian Maharaja Thali">South Indian Maharaja Thali (₹400)</option>
                      <option value="Butter Chicken with Butter Naan">Butter Chicken with Butter Naan (₹600)</option>
                      <option value="Masala Chai">Masala Chai (₹50)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-slate-500 font-semibold uppercase tracking-widest text-[9px]">Quantity</label>
                      <input 
                        type="number" 
                        min={1} 
                        value={orderQty} 
                        onChange={(e) => setOrderQty(Math.max(1, Number(e.target.value)))}
                        className="w-full bg-white border border-slate-300 rounded p-1.5 text-xs font-semibold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-500 font-semibold uppercase tracking-widest text-[9px]">Unit Price (₹)</label>
                      <input 
                        type="text" 
                        value={orderPrice} 
                        disabled 
                        className="w-full bg-slate-100 border border-slate-200 rounded p-1.5 text-xs font-semibold text-slate-500"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!selectedBookingForFood) {
                        alert("कृपया कमरा चुने। / Please select an active guest room.");
                        return;
                      }
                      addFoodOrder(selectedBookingForFood, orderItem, orderQty, orderPrice);
                      alert("ORDER ADDED: Post-billed directly to reservation invoice.");
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded shadow-sm"
                  >
                    Confirm & Send to Kitchen KOT
                  </button>
                </div>
              </div>

              {/* Active Orders List */}
              <div className="space-y-3">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Active Kitchen Tickets (KOT)</h4>
                <div className="divide-y divide-slate-100">
                  {foodOrders.map((ord) => (
                    <div key={ord.id} className="py-2 flex justify-between items-center text-[10px]">
                      <div>
                        <span className="font-bold text-slate-800">Room {ord.roomNo}</span> • <span>{ord.itemName} (Qty: {ord.qty})</span>
                        <p className="text-slate-400 mt-0.5">Order Time: {ord.orderTime}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[8px] ${
                          ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ord.status}
                        </span>
                        {ord.status !== 'Delivered' && (
                          <button
                            type="button"
                            onClick={() => updateFoodStatus(ord.id, 'Delivered')}
                            className="bg-slate-900 text-white hover:bg-slate-800 px-2 py-0.5 rounded font-semibold text-[8px]"
                          >
                            Mark Delivered
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 5. LAUNDRY TAB */}
        {activeTab === 'laundry' && (
          <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-sm">
                लांड्री ठेकेदार प्रबंधन (Linen Laundry Contractor Workflows)
              </h3>
              <p className="text-slate-400 text-[10px]">Send dirty sheets, pillow covers and guest drycleaning to external laundry vendors with automatic pricing.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Form */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Dispatch Laundry Item</h4>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-slate-500 font-semibold uppercase tracking-widest text-[9px]">Associate with Active Room *</label>
                    <select
                      value={selectedBookingForLaundry}
                      onChange={(e) => setSelectedBookingForLaundry(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded p-2 text-xs font-semibold"
                    >
                      <option value="">-- Choose active room --</option>
                      {activeStays.map((b) => (
                        <option key={b.id} value={b.id}>Room {b.roomNo} - {b.guestName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-500 font-semibold uppercase tracking-widest text-[9px]">Linen Item Category *</label>
                    <select
                      value={laundryItem}
                      onChange={(e) => {
                        const item = e.target.value;
                        setLaundryItem(item);
                        setLaundryPrice(item.includes("Dryclean") ? 120 : 150);
                      }}
                      className="w-full bg-white border border-slate-300 rounded p-2 text-xs font-semibold"
                    >
                      <option value="Bedsheet & Blanket Softwash">Bedsheet & Blanket Softwash (₹150)</option>
                      <option value="Cotton Kurta Pajama Dryclean">Cotton Kurta Pajama Dryclean (₹120)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-slate-500 font-semibold uppercase tracking-widest text-[9px]">Laundry Contractor Vendor *</label>
                      <select
                        value={laundryVendor}
                        onChange={(e) => setLaundryVendor(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded p-2 text-xs font-semibold"
                      >
                        <option value="Super Laundry Express">Super Laundry Express</option>
                        <option value="Shine Laundry, Delhi Service">Shine Laundry, Delhi Service</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-500 font-semibold uppercase tracking-widest text-[9px]">Linen quantity</label>
                      <input 
                        type="number" 
                        min={1} 
                        value={laundryQty} 
                        onChange={(e) => setLaundryQty(Math.max(1, Number(e.target.value)))}
                        className="w-full bg-white border border-slate-300 rounded p-1.5 text-xs font-semibold font-mono"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!selectedBookingForLaundry) {
                        alert("कृपया कमरा चुने। / Please choose active room first.");
                        return;
                      }
                      addLaundryItem(selectedBookingForLaundry, laundryItem, laundryQty, laundryPrice, laundryVendor);
                      alert("LAUNDRY LOAD RECORDED: Post-billed directly to guest room info.");
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded shadow-sm"
                  >
                    Send to Contractor Dispatch Shop
                  </button>
                </div>
              </div>

              {/* Status List */}
              <div className="space-y-3">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Laundry contractor dispatch feed</h4>
                <div className="divide-y divide-slate-100">
                  {laundryItems.map((lnd) => (
                    <div key={lnd.id} className="py-2.5 flex justify-between items-center text-[10px]">
                      <div>
                        <span className="font-bold text-slate-800 block">Room {lnd.roomNo} — {lnd.itemName} (Qty: {lnd.qty})</span>
                        <span className="text-slate-400 block text-[9px]">Contractor: <b>{lnd.vendorName}</b></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded font-bold text-[8px] ${
                          lnd.status === 'Done' ? 'bg-emerald-50 text-emerald-800' : (lnd.status === 'Sent to Vendor' ? 'bg-blue-50 text-blue-800' : 'bg-slate-100 text-slate-600')
                        }`}>
                          {lnd.status}
                        </span>
                        {lnd.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => updateLaundryStatus(lnd.id, 'Sent to Vendor')}
                            className="bg-blue-600 text-white hover:bg-blue-700 p-0.5 rounded font-semibold text-[8px]"
                          >
                            Dispatch
                          </button>
                        )}
                        {lnd.status === 'Sent to Vendor' && (
                          <button
                            type="button"
                            onClick={() => updateLaundryStatus(lnd.id, 'Done')}
                            className="bg-emerald-600 text-white hover:bg-emerald-700 p-0.5 rounded font-semibold text-[8px]"
                          >
                            Mark Clean Received
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. STAFF & PAYROLL TAB */}
        {activeTab === 'staff' && (
          <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-sm">
                कर्मचारी उपस्थिति व सैलरी रजिस्टर (Staff Roster, Attendance & Salary manager)
              </h3>
              <p className="text-slate-400 text-[10px]">Mark daily attendance, calculate wage logs, and track cash payouts.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                    <th className="py-2.5 px-3">Staff Name</th>
                    <th className="py-2.5 px-3">Role</th>
                    <th className="py-2.5 px-3">Monthly Wage</th>
                    <th className="py-2.5 px-3">Direct Attendance (Today)</th>
                    <th className="py-2.5 px-3">Roster Logs</th>
                    <th className="py-2.5 px-3 text-right">Payroll Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[11px]">
                  {staff.map((employee) => {
                    const todayKey = '2026-06-15'; // constant simulated date
                    const todayStatus = employee.attendance[todayKey] || 'Absent';
                    
                    return (
                      <tr key={employee.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-3 font-bold text-slate-800">{employee.name}</td>
                        <td className="py-3 px-3 text-slate-500 font-semibold">{employee.role}</td>
                        <td className="py-3 px-3 font-mono font-bold text-slate-700">₹{employee.salary}</td>
                        <td className="py-3 px-3">
                          <select
                            value={todayStatus}
                            onChange={(e) => logAttendance(employee.id, todayKey, e.target.value as any)}
                            className="bg-slate-150 border border-slate-200 rounded p-1 text-[10px] font-semibold"
                          >
                            <option value="Present">Present</option>
                            <option value="Absent">Absent</option>
                            <option value="Leave">Leave</option>
                          </select>
                        </td>
                        <td className="py-3 px-3">
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold">
                            ✓ Logs Updated
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center gap-2 justify-end">
                            <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                              employee.status === 'Paid' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
                            }`}>
                              {employee.status === 'Paid' ? 'Paid' : 'Pending'}
                            </span>
                            {employee.status === 'Pending' && (
                              <button
                                type="button"
                                onClick={() => markSalaryPaid(employee.id)}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-0.5 px-2 rounded text-[9.5px]"
                              >
                                Payout Wage
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 7. GOOGLE REVIEWS & AI TAB */}
        {activeTab === 'reviews' && (
          <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                गूगल रिव्यूज व एआई प्रत्युत्तर सहायक (Google Review Reputation & Gemini AI Auto-responder)
              </h3>
              <p className="text-slate-400 text-[10px] mt-0.5">
                Utilize server-side <b>Gemini-3.5-flash</b> to analyze guest review comments and generate warm, bilingual, professional responses in Hindi and English.
              </p>
            </div>

            <div className="space-y-6">
              {reviews.map((rev) => (
                <div key={rev.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 md:p-5 space-y-4">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <span className="font-bold text-slate-800 text-sm block">{rev.author}</span>
                      <span className="text-slate-400 block text-[9px]">Posted on: {rev.date}</span>
                    </div>

                    <div className="flex gap-1 items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-3.5 h-3.5 ${
                            star <= rev.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 font-medium italic bg-white p-3 rounded-lg border border-slate-100 leading-relaxed">
                    "{rev.comment}"
                  </p>

                  {/* AI Response Area */}
                  {rev.replyText ? (
                    <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 space-y-2">
                      <div className="flex items-center gap-1.5 text-slate-500 font-semibold text-[10px] uppercase">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        Reputation Manager Submitted Reply
                      </div>
                      <p className="whitespace-pre-line text-xs font-serif leading-relaxed text-slate-700">
                        {rev.replyText}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleAiReviewGenerate(rev.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-1.5 px-3 rounded flex items-center gap-1 shadow-sm font-mono"
                          disabled={aiLoading[rev.id]}
                        >
                          {aiLoading[rev.id] ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              Gemini generating reply...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3 h-3 text-emerald-300" />
                              Generate Gemini AI Bilingual Response
                            </>
                          )}
                        </button>
                      </div>

                      {editingReply[rev.id] && (
                        <div className="space-y-2 border-t border-slate-200 pt-3">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Edit Suggested Response</label>
                          <textarea
                            value={editingReply[rev.id]}
                            onChange={(e) => setEditingReply(prev => ({ ...prev, [rev.id]: e.target.value }))}
                            className="w-full bg-white border border-slate-300 rounded-lg p-3 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none font-serif leading-relaxed h-32"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              submitReviewReply(rev.id, editingReply[rev.id]);
                            }}
                            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-1.5 px-4 rounded text-xs shadow"
                          >
                            Submit Response Online
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
