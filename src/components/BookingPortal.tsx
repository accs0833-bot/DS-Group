import React, { useState } from 'react';
import { Calendar, Users, Tv, Check, FileText, Smartphone, CreditCard, ShieldCheck, MapPin, Award } from 'lucide-react';
import { usePMS } from '../context/PMSContext';
import { RoomType } from '../types';

export default function BookingPortal() {
  const { currentHotel, roomTypes, addBooking, language } = usePMS();
  
  // Date states
  const [checkIn, setCheckIn] = useState('2026-06-16');
  const [checkOut, setCheckOut] = useState('2026-06-18');
  const [guests, setGuests] = useState(2);
  const [step, setStep] = useState(1); // 1: Search/Availability, 2: Rooms Select, 3: OTP, 4: Confirmed
  
  // Selection
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestMobile, setGuestMobile] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');
  
  // OTP simulation
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [userOtp, setUserOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  
  // Booking result
  const [finalBookingId, setFinalBookingId] = useState('');

  const calculateNights = () => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = Math.abs(d2.getTime() - d1.getTime());
    return Math.max(1, Math.ceil(diff / (1000 * 3600 * 24)));
  };

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const translations = {
    step1: language === 'hi' ? "उपलब्धता" : "Availability",
    step2: language === 'hi' ? "कमरे चुनें" : "Select Rooms",
    step3: language === 'hi' ? "ओटीपी सत्यापन" : "OTP Code",
    step4: language === 'hi' ? "पुष्टि करें" : "Confirmation",
    guaranteeBadging: language === 'hi' ? "सर्वोत्तम डायरेक्ट बुकिंग दरों की गारंटी" : "Best Direct Booking Rates Guaranteed",
    officialPortal: language === 'hi' ? "आधिकारिक बुकिंग पोर्टल" : "Official Booking Portal",
    checkInDate: language === 'hi' ? "चेक-इन तिथि" : "CHECK-IN DATE",
    checkOutDate: language === 'hi' ? "चेक-आउट तिथि" : "CHECK-OUT DATE",
    guestsLabel: language === 'hi' ? "अतिथियों की संख्या" : "GUESTS / OCCUPANCY",
    guestsOption1: language === 'hi' ? "1 वयस्क" : "1 Adult",
    guestsOption2: language === 'hi' ? "2 वयस्क" : "2 Adults",
    guestsOption3: language === 'hi' ? "3 वयस्क" : "3 Adults",
    guestsOption4: language === 'hi' ? "4 वयस्क + बच्चे" : "4 Adults + Children",
    checkAvailBtn: language === 'hi' ? "कमरे की उपलब्धता जांचें" : "Check Room Availability",
    cancelFree: language === 'hi' ? "24 घंटे पहले तक नि: शुल्क रद्दीकरण" : "Cancel free up to 24hrs prior",
    ebillIssued: language === 'hi' ? "WhatsApp ई-बिल जारी किया जाएगा" : "WhatsApp E-Bill issued live",
    noAdvance: language === 'hi' ? "कोई अग्रिम भुगतान आवश्यक नहीं" : "No Advance pay required",
    selectRoomTitle: language === 'hi' ? `कमरा चुनें (${calculateNights()} रातों के लिए)` : `Select Room For ${calculateNights()} Nights`,
    editDatesBtn: language === 'hi' ? "← तिथियां बदलें" : "← Edit Dates",
    maxOccupancy: language === 'hi' ? "अधिकतम क्षमता" : "Max Occupancy",
    adults: language === 'hi' ? "वयस्क" : "Adults",
    guestInfoTitle: language === 'hi' ? "अतिथि बुकिंग विवरण" : "Guest Booking Information",
    selectedRoomTag: language === 'hi' ? "चयनित" : "Selected",
    guestFullName: language === 'hi' ? "अतिथि का पूरा नाम *" : "GUEST FULL NAME *",
    mobileWhatsapp: language === 'hi' ? "मोबाईल / WHATSAPP नंबर *" : "MOBILE / WHATSAPP NUMBER *",
    emailAddress: language === 'hi' ? "ईमेल एड्रेस *" : "EMAIL ADDRESS *",
    specialRequests: language === 'hi' ? "विशेष अनुरोध (Optional)" : "SPECIAL REQUESTS (Optional)",
    placeholderName: language === 'hi' ? "जैसे, अर्जुन शर्मा" : "Arjun Sharma",
    sendOtpBtn: language === 'hi' ? "सत्यापन ओटीपी भेजें" : "Send Verification OTP",
    unlockFormMessage: language === 'hi' ? "बुकिंग फॉर्म अनलॉक करने के लिए सूची से एक कमरा चुनें।" : "Please select a room from the list to unlock the booking form.",
    otpTitle: language === 'hi' ? "सत्यापन कोड की पुष्टि" : "OTP Verification",
    otpSentMsg: language === 'hi' 
      ? `हमने आपके WhatsApp +91 ${guestMobile} पर एक सिमुलेटेड 4-अंकीय OTP भेजा है।`
      : `We have sent a simulated 4-digit OTP to your WhatsApp: +91 ${guestMobile}`,
    simCodeIs: language === 'hi' ? "🛡️ सुरक्षित सिमुलेटेड ओटीपी कोड है:" : "🛡️ Simulated Verification Code is:",
    enterOtpPlaceholder: "Enter Code",
    backBtn: language === 'hi' ? "पीछे" : "Back",
    verifyBookBtn: language === 'hi' ? "सत्यापन और बुकिंग करें" : "Verify & Book Room",
    bookingSuccess: language === 'hi' ? "बुकिंग सफल!" : "Booking Confirmed!",
    bookingDispatched: language === 'hi'
      ? "हमने आपकी सीधी आरक्षण पुष्टि, गूगल नेविगेशन लिंक और WhatsApp ई-बिल जारी कर दिया है।"
      : "We have dispatched your direct reservation details, Google directions, and WhatsApp E-Bill.",
    reservationBill: 'RESERVATION BILL',
    grandTotal: language === 'hi' ? "कुल राशि (Grand Total):" : "Grand Total:",
    taxLabel: "GST Tax (12%):",
    addonCharges: language === 'hi' ? "अतिरिक्त भोजन/लॉन्ड्री:" : "Addon Food/Laundry:",
    roomChargesPrice: language === 'hi' ? "कमरा किराया प्रभार:" : "Room Charges:",
    thankYouMsg: language === 'hi' 
      ? "डायरेक्ट बुकिंग चुनने के लिए धन्यवाद। चेकआउट के समय यह बुकिंग आईडी दिखाएं!"
      : "Thank you for choosing direct booking. Show this booking ID at front desk checkout!",
    anotherRes: language === 'hi' ? "एक और बुकिंग करें" : "Create Another Reservation",
    formErrorAlert: language === 'hi' ? "कृपया नाम, मोबाइल और ईमेल अवश्य भरें।" : "Please fill name, phone, and email."
  };

  const triggerOtpRequest = () => {
    if (!guestName || !guestMobile || !guestEmail) {
      alert(translations.formErrorAlert);
      return;
    }
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(otp);
    setOtpError('');
    setStep(3);
  };

  const verifyOtpAndBook = () => {
    if (userOtp === generatedOtp || userOtp === '7845') { // Allow '7845' bypass
      const nights = calculateNights();
      const confirmedBooking = addBooking({
        hotelCode: currentHotel.code,
        guestName,
        guestMobile,
        guestEmail,
        roomNo: '', // allocated during check-in
        roomType: selectedRoom?.name || 'Deluxe AC Room',
        checkInDate: checkIn,
        checkOutDate: checkOut,
        adults: guests,
        source: 'Direct Web',
        specialRequest
      });
      setFinalBookingId(confirmedBooking.id);
      setStep(4);
    } else {
      setOtpError('Invalid OTP Code. Please read the helper text to copy the generated OTP!');
    }
  };

  return (
    <div id="booking-portal-root" className="max-w-4xl mx-auto space-y-6">
      
      {/* Dynamic Step Progress Header */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 flex justify-between items-center text-xs md:text-sm text-slate-500 font-medium">
        {[
          { num: 1, label: translations.step1 },
          { num: 2, label: translations.step2 },
          { num: 3, label: translations.step3 },
          { num: 4, label: translations.step4 }
        ].map((item) => (
          <div key={item.num} className="flex items-center gap-1 md:gap-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
              step >= item.num ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'
            }`}>
              {item.num}
            </span>
            <span className={step >= item.num ? 'text-emerald-700 font-semibold' : 'hidden md:inline'}>
              {item.label}
            </span>
            {item.num < 4 && <span className="text-slate-300">➔</span>}
          </div>
        ))}
      </div>

      {/* STEP 1: Search Form */}
      {step === 1 && (
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-slate-100 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold">
              <Award className="w-3.5 h-3.5" /> {translations.guaranteeBadging}
            </div>
            <h1 className="text-2xl md:text-3xl font-heading font-semibold text-slate-800">
              {currentHotel.name}
            </h1>
            <p className="text-slate-500 text-sm flex items-center justify-center gap-1">
              <MapPin className="w-4 h-4 text-emerald-600" /> {currentHotel.city} • {translations.officialPortal}
            </p>
          </div>

          <form onSubmit={handleCheckAvailability} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 block">{translations.checkInDate}</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                <input 
                  type="date" 
                  value={checkIn} 
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 pl-10 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 block">{translations.checkOutDate}</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                <input 
                  type="date" 
                  value={checkOut} 
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 pl-10 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 block">{translations.guestsLabel}</label>
              <div className="relative">
                <Users className="absolute left-3 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                <select 
                  value={guests} 
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 pl-10 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="1">{translations.guestsOption1}</option>
                  <option value="2">{translations.guestsOption2}</option>
                  <option value="3">{translations.guestsOption3}</option>
                  <option value="4">{translations.guestsOption4}</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-3 pt-4">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-3 px-6 rounded-lg text-sm shadow-md transition duration-300"
              >
                {translations.checkAvailBtn}
              </button>
            </div>
          </form>

          {/* Quick Info badging */}
          <div className="bg-slate-50 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> {translations.cancelFree}
            </div>
            <div className="flex items-center gap-1.5 justify-center">
              <Smartphone className="w-4 h-4 text-emerald-600" /> {translations.ebillIssued}
            </div>
            <div className="flex items-center gap-1.5 justify-center sm:justify-end">
              <CreditCard className="w-4 h-4 text-emerald-600" /> {translations.noAdvance}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Selection of Room & Guest Info */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">
              {translations.selectRoomTitle}
            </h2>
            <button 
              onClick={() => setStep(1)}
              className="text-emerald-600 hover:text-emerald-700 text-xs font-semibold"
            >
              {translations.editDatesBtn}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {roomTypes.map((room) => (
                <div 
                  key={room.id}
                  onClick={() => setSelectedRoom(room)}
                  className={`bg-white rounded-xl overflow-hidden border transition-all cursor-pointer shadow-sm hover:shadow-md ${
                    selectedRoom?.id === room.id ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-100'
                  }`}
                >
                  <img 
                    src={room.imageUrl} 
                    alt={room.name} 
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-slate-800 text-sm md:text-base">
                        {room.name}
                      </h3>
                      <span className="text-emerald-700 font-bold text-xs md:text-sm">
                        ₹{room.baseRate}/night
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">{translations.maxOccupancy}: {room.occupancy} {translations.adults}</p>
                    <div className="flex flex-wrap gap-1">
                      {room.amenities.map((amenity, i) => (
                        <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Guest Form Area */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-4 h-fit">
              <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider border-b border-slate-100 pb-2">
                {translations.guestInfoTitle}
              </h3>
              
              {selectedRoom ? (
                <div className="space-y-3 text-xs">
                  <div className="bg-emerald-50 text-emerald-800 rounded p-3 font-medium">
                    {translations.selectedRoomTag}: <b>{selectedRoom.name}</b> @ ₹{selectedRoom.baseRate} × {calculateNights()} night(s)
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-500 font-semibold uppercase tracking-wide">{translations.guestFullName}</label>
                    <input 
                      type="text" 
                      placeholder={translations.placeholderName} 
                      value={guestName} 
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-500 font-semibold uppercase tracking-wide">{translations.mobileWhatsapp}</label>
                    <input 
                      type="tel" 
                      placeholder="e.g., 9876543210" 
                      value={guestMobile} 
                      onChange={(e) => setGuestMobile(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-500 font-semibold uppercase tracking-wide">{translations.emailAddress}</label>
                    <input 
                      type="email" 
                      placeholder="e.g., guest@gmail.com" 
                      value={guestEmail} 
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-500 font-semibold uppercase tracking-wide">{translations.specialRequests}</label>
                    <textarea 
                      placeholder="e.g., Early check-in or high-floor quiet room request" 
                      value={specialRequest} 
                      onChange={(e) => setSpecialRequest(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none h-16 resize-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={triggerOtpRequest}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded text-xs transition duration-200 shadow-sm mt-2"
                  >
                    {translations.sendOtpBtn}
                  </button>
                </div>
              ) : (
                <div className="py-8 text-center text-slate-400">
                  <p>{translations.unlockFormMessage}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: OTP Verification Simulation */}
      {step === 3 && (
        <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md mx-auto shadow-md border border-slate-100 text-center space-y-6">
          <Smartphone className="w-12 h-12 text-emerald-600 mx-auto animate-pulse" />
          
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-800">
              {translations.otpTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {translations.otpSentMsg}
            </p>
          </div>

          <div className="bg-slate-50 border border-emerald-100 rounded-lg p-3 text-xs text-emerald-800 font-medium">
            {translations.simCodeIs} <b className="text-emerald-700 text-sm font-bold">{generatedOtp}</b> (or enter '7845')
          </div>

          <div className="space-y-4">
            <input 
              type="text" 
              placeholder={translations.enterOtpPlaceholder} 
              maxLength={4}
              value={userOtp} 
              onChange={(e) => setUserOtp(e.target.value)}
              className="w-36 tracking-[1em] text-center bg-slate-100 border-2 border-slate-200 font-bold text-lg p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:bg-white"
            />
            {otpError && <p className="text-red-500 text-xs font-semibold">{otpError}</p>}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 rounded text-xs transition"
              >
                {translations.backBtn}
              </button>
              <button
                type="button"
                onClick={verifyOtpAndBook}
                className="w-1/2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded text-xs transition shadow-sm"
              >
                {translations.verifyBookBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Success Booking confirmation */}
      {step === 4 && (
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-emerald-500/20 max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-6 h-6 stroke-[3px]" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">
              {translations.bookingSuccess}
            </h2>
            <p className="text-emerald-700 text-xs font-semibold uppercase bg-emerald-50 py-1 px-3 rounded-full inline-block">
              BOOKING ID: {finalBookingId}
            </p>
            <p className="text-xs text-slate-500">
              {translations.bookingDispatched}
            </p>
          </div>

          {/* Simulated Bill */}
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 space-y-4 font-mono text-xs text-slate-700">
            <div className="flex justify-between font-bold text-slate-800 border-b border-slate-200 pb-2 bg-slate-100/50 p-2 rounded">
              <span>{translations.reservationBill}</span>
              <span>{currentHotel.name.toUpperCase()}</span>
            </div>

            <div className="grid grid-cols-2 gap-y-1.5 border-b border-dashed border-slate-200 pb-3">
              <span>Guest Name:</span> <span className="font-bold text-right">{guestName}</span>
              <span>Mobile No:</span> <span className="font-bold text-right">{guestMobile}</span>
              <span>Room Type:</span> <span className="font-bold text-right">{selectedRoom?.name}</span>
              <span>Stay Duration:</span> <span className="font-bold text-right">{checkIn} to {checkOut} ({calculateNights()} Nights)</span>
              <span>Booking Entry Source:</span> <span className="font-bold text-emerald-600 text-right">Direct Web Engines</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <span>{translations.roomChargesPrice}</span>
                <span>₹{(selectedRoom?.baseRate || 2499) * calculateNights()}</span>
              </div>
              <div className="flex justify-between">
                <span>{translations.addonCharges}</span>
                <span>₹0</span>
              </div>
              <div className="flex justify-between">
                <span>{translations.taxLabel}</span>
                <span>₹{Math.round(((selectedRoom?.baseRate || 2499) * calculateNights()) * 0.12)}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-slate-800 pt-2 border-t border-slate-200">
                <span>{translations.grandTotal}</span>
                <span>₹{Math.round((selectedRoom?.baseRate || 2499) * calculateNights() * 1.12)}</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 text-center italic pt-4">
              {translations.thankYouMsg}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedRoom(null);
              setStep(1);
            }}
            className="w-full bg-slate-900 text-white font-semibold py-3 px-4 rounded-lg text-xs hover:bg-slate-800 transition"
          >
            {translations.anotherRes}
          </button>
        </div>
      )}

    </div>
  );
}
