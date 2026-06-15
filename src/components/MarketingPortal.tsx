import React, { useState, useEffect } from 'react';
import { Shield, Sparkles, Zap, DollarSign, Send, Star, ExternalLink, ArrowRight, ShieldCheck, PlayCircle, PlusCircle, Check } from 'lucide-react';
import { usePMS } from '../context/PMSContext';

interface MarketingPortalProps {
  onOnboardComplete: () => void;
}

export default function MarketingPortal({ onOnboardComplete }: MarketingPortalProps) {
  const { addOnboardedHotel, setCurrentHotelByCode, language } = usePMS();
  const [hotelName, setHotelName] = useState('');
  const [city, setCity] = useState('');
  const [gst, setGst] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [onboardedCode, setOnboardedCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');

  // Synchronize plan names to selected language
  useEffect(() => {
    setSelectedPlan(language === 'hi' ? 'फ्री ट्रायल (3-Month Trial)' : 'Free Trial (3-Month Trial)');
  }, [language]);

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    const element = document.getElementById('onboard-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hotelName || !city || !phone || !email) {
      setErrorMsg(
        language === 'hi' 
          ? "कृपया सभी अनिवार्य फ़ील्ड भरें।" 
          : "Please fill out all mandatory fields."
      );
      return;
    }
    setErrorMsg('');
    const newCode = addOnboardedHotel(hotelName, city, phone, email, gst);
    setOnboardedCode(newCode);
    setCurrentHotelByCode(newCode);
    
    // Auto reset
    setHotelName('');
    setCity('');
    setGst('');
    setPhone('');
    setEmail('');
  };

  const translations = {
    heroTag: language === 'hi'
      ? "भारत का सर्वोत्कृष्ट क्लाउड-आधारित होटल पी.एम.एस. और डायरेक्ट बुकिंग प्लेटफॉर्म"
      : "India's Elite Cloud-Based Hotel PMS & Direct Booking Platform",
    heroHeadingMain: language === 'hi' ? "DS Group: " : "DS Group: ",
    heroHeadingAccent: language === 'hi' ? "त्वरित चेक-इन और शक्तिशाली स्वचालन" : "Instant Check-Ins & Powerful Automations",
    heroDesc: language === 'hi'
      ? "अपनी होटल संपत्तियों को सुचारू रूप से नियंत्रित करें। 1-मिनट eKYC, WhatsApp ई-बिल, स्मार्ट F&B रेस्टोरेंट, लॉन्ड्री ऑपरेशंस और गूगल रिव्यूज एक ही क्लाउड-आधारित पीएमएस पर।"
      : "Control your hotel properties fluidly. Seamless 1-minute digital guest eKYC, automatic WhatsApp e-bills, smart KOT F&B room service, laundry, and AI reviews responder-all under one consolidated SaaS core.",
    tryFreeBtn: language === 'hi' ? "फ्री ट्रायल शुरू करें" : "Try Free Onboarding Now",
    visitAdminBtn: language === 'hi' ? "लॉग इन एडमिन" : "Visit Admin Dashboard",
    keyFeaturesHeading: language === 'hi' ? "मुख्य विशेषताएं जो बिजनेस बढ़ाएं" : "Key Cloud PMS Modules",
    keyFeaturesDesc: language === 'hi'
      ? "होटल स्टाफ, किचन, लॉन्ड्री और राजस्व प्रबंधकों के लिए आवश्यक सभी टूल्स एक ही स्थान पर।"
      : "Everything your front-desk, kitchen, laundry, and revenue teams need under one unified dashboard.",
    plansHeading: language === 'hi' ? "लचीली सदस्यता योजनाएं" : "Flexible Subscription Plans",
    plansDesc: language === 'hi'
      ? "अपनी अवधि के अनुसार सर्वश्रेष्ठ योजना चुनें। सभी योजनाओं में पूर्ण पीएमएस सुइट शामिल है।"
      : "Choose a tenure-based plan. All structures include the full array of front-office & PMS tools.",
    popularTag: language === 'hi' ? "सबसे लोकप्रिय" : "Most Popular",
    registerTitle: language === 'hi' ? "संपत्ति पंजीकरण" : "Property Registration",
    registerHeading: language === 'hi' ? "अपने होटल को तुरंत ऑनबोर्ड करें" : "Register Your Hotel Profile",
    registerDesc: language === 'hi'
      ? "रजिस्टर करने के तुरंत बाद आप सीधे अपने नए होटल को पी.एम.एस. में कॉन्फ़िगर और प्रबंधित कर सकेंगे।"
      : "Immediately configure and manage your newly registered hospitality property on our cloud engine.",
    selectedPlanLabel: language === 'hi' ? "चयनित सदस्यता:" : "Selected Tenure Plan:",
    hotelNameLabel: language === 'hi' ? "होटल का नाम *" : "HOTEL NAME *",
    cityLabel: language === 'hi' ? "शहर / राज्य *" : "CITY / STATE *",
    phoneLabel: language === 'hi' ? "मोबाईल नंबर (WhatsApp) *" : "MOBILE NUMBER (WhatsApp) *",
    emailLabel: language === 'hi' ? "ईमेल एड्रेस *" : "EMAIL ADDRESS *",
    gstLabel: language === 'hi' ? "GST नंबर (Optional)" : "GST NUMBER (Optional)",
    onboardBtn: language === 'hi' ? "नया होटल ऑनबोर्ड करें" : "Confirm Onboard Hotel",
    successTitle: language === 'hi' ? "होटल सफलतापूर्वक ऑनबोर्ड हुआ!" : "Hotel Onboarded Successfully!",
    successSubtitle: language === 'hi' ? "आपका विशिष्ट होटल कोड है:" : "Your dynamically generated tenant code is:",
    successDesc: language === 'hi'
      ? "हमने इस नए होटल को प्रबंधित करने के लिए आपके सक्रिय कार्यक्षेत्र को स्वचालित रूप से समायोजित कर दिया है।"
      : "We have automatically adjusted your active workspace to manage this newly created hotel. Let's head straight to the control dashboard.",
    openDashboardBtn: language === 'hi' ? "ओपन एडमिन डैशबोर्ड" : "Open Control Dashboard",
  };

  const featuresList = [
    {
      icon: <Zap className="w-5 h-5 text-emerald-600" />,
      title: language === 'hi' ? "1-मिनट चेक-इन व eKYC" : "1-Min Check-In & Guest eKYC",
      desc: language === 'hi' 
        ? "आधार कार्ड, ड्राइविंग लाइसेंस, या पासपोर्ट अपलोड करते ही विवरण ऑटो-फिल। eKYC तुरंत सत्यापित करता है।"
        : "Auto-extract customer details instantly by scanning Aadhaar, driving licenses, or passports with offline eKYC sandbox."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      title: language === 'hi' ? "स्मार्ट बिलिंग और GST ई-इन्वॉइस" : "GST Invoices & Smart Folios",
      desc: language === 'hi'
        ? "कमरे, रेस्टोरेंट भोजन, और लॉन्ड्री के शुल्कों को स्वचालित रूप से जोड़कर पूर्ण बिल तैयार करें और WhatsApp पर भेजें।"
        : "Pool room tabs, kitchen KOT bills, and laundry charges automatically onto a single unified checkout bill sent on WhatsApp."
    },
    {
      icon: <Star className="w-5 h-5 text-emerald-600" />,
      title: language === 'hi' ? "गूगल रिव्यूज व AI उत्तर" : "Google Reviews & AI Responder",
      desc: language === 'hi'
        ? "आने वाले गूगल रिव्यूज को डैशबोर्ड पर ट्रैक करें। एक-क्लिक में Gemini AI का उपयोग करके व्यावसायिक द्विभाषी उत्तर जेनेरेट करें।"
        : "Track public hotel feedback, audit general sentiment, and draft flawless personalized replies using Gemini with one click."
    },
    {
      icon: <DollarSign className="w-5 h-5 text-emerald-600" />,
      title: language === 'hi' ? "F&B रेस्टोरेंट और केओटी (KOT)" : "F&B Dining & KOT Engine",
      desc: language === 'hi'
        ? "किचन में केओटी (Kitchen Order Tickets) भेजें, कमरे की सर्विसिंग को सीधे ग्राहक के चेकआउट बिल से जोड़ें।"
        : "Dispatch dynamic digital Kitchen Order Tickets to chef panels, track dining statuses, and log food costs seamlessly."
    },
    {
      icon: <Shield className="w-5 h-5 text-emerald-600" />,
      title: language === 'hi' ? "स्मार्ट लॉन्ड्री प्रबंधन" : "Contractor Laundry Manager",
      desc: language === 'hi'
        ? "चद्दर, तकिया और कंबल को धोबी ठेकेदार(vendor) के साथ ट्रैक करें। डिलीवरी स्थिति और भुगतान का स्पष्ट विवरण बनाए रखें।"
        : "Track massive linen counts sent to third-party laundry contractors. Audit outstanding items and control vendor payrolls."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-emerald-600" />,
      title: language === 'hi' ? "कर्मचारी उपस्थिति व सैलरी" : "Staff Attendance & Payroll",
      desc: language === 'hi'
        ? "होटल स्टाफ की उपस्थिति दर्ज करें, उनके दैनिक वेतन या मासिक सैलरी का प्रबंधन करें और पारिश्रमिक बिल सहेजें।"
        : "Log staff check-ins daily, calculate daily/monthly payroll payouts based on performance indicators, and track payments."
    }
  ];

  const plansData = [
    {
      period: language === 'hi' ? "त्रैमासिक योजना" : "Quarterly Plan",
      price: "₹3,999",
      month: language === 'hi' ? "₹1,333 / महीना" : "₹1,333 / month",
      popular: false,
      features: language === 'hi' ? [
        "पूर्ण पीएमएस डैशबोर्ड और ऑडिट सूट्स",
        "असीमित गेस्ट बुकिंग वेब पेज",
        "WhatsApp OTP और ई-बिलिंग एकीकरण",
        "KOT रेस्टोरेंट और लॉन्ड्री मॉड्यूल्स",
        "बुनियादी व्यापार एनालिटिक्स"
      ] : [
        "Full cloud PMS Dashboard access",
        "Unlimited direct room bookings",
        "WhatsApp OTP check-ins & billing",
        "F&B KOT & Contractor Laundry",
        "Basic operational analytics"
      ],
      btnText: language === 'hi' ? "3 महीने के लिए खरीदें" : "Subscribe for 3 Months"
    },
    {
      period: language === 'hi' ? "अर्धवार्षिक योजना" : "Half-Yearly Plan",
      price: "₹6,999",
      month: language === 'hi' ? "₹1,166 / महीना" : "₹1,166 / month",
      popular: true,
      features: language === 'hi' ? [
        "त्रैमासिक योजना की सभी सुविधाएं",
        "मल्टी-प्रॉपर्टी कॉरपोरेट हब व्यू",
        "गूगल रिव्यूज ऑटोमेशन (Gemini AI)",
        "स्टाफ अटेंडेंस और एडवांस पेरोल",
        "प्राथमिकता 24/7 कस्टमर सपोर्ट"
      ] : [
        "Everything in Quarterly Plan",
        "Multi-property corporate suite view",
        "Google Review reply automation (Gemini AI)",
        "Staff Attendance & Salary Module",
        "Priority Support 24/7"
      ],
      btnText: language === 'hi' ? "6 महीने के लिए खरीदें" : "Subscribe for 6 Months"
    },
    {
      period: language === 'hi' ? "वार्षिक योजना" : "Yearly Plan",
      price: "₹11,999",
      month: language === 'hi' ? "₹999 / महीना" : "₹999 / month",
      popular: false,
      features: language === 'hi' ? [
        "अर्धवार्षिक योजना की सभी सुविधाएं",
        "प्रीमियम ऑनबोर्डिंग और डेटा माइग्रेशन",
        "वर्डप्रेस प्लगइन अनुकूलता सपोर्ट",
        "समर्पित व्यक्तिगत हॉटलाइन मैनेजर",
        "0% अतिरिक्त कमिटी या बुकिंग चार्ज"
      ] : [
        "Everything in Half-Yearly Plan",
        "Premium site onboarding assistance",
        "WordPress Plugin custom configuration",
        "Dedicated Account Line Manager",
        "0% Commission on direct bookings"
      ],
      btnText: language === 'hi' ? "12 महीने के लिए खरीदें" : "Subscribe for 12 Months"
    }
  ];

  return (
    <div id="marketing-portal-root" className="space-y-16">
      
      {/* Hero Section */}
      <div className="relative text-center py-10 md:py-16 space-y-6 max-w-4xl mx-auto">
        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs px-4 py-1.5 rounded-full font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" /> {translations.heroTag}
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-5xl font-heading font-semibold text-slate-900 tracking-tight leading-tight">
          {translations.heroHeadingMain}
          <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            {translations.heroHeadingAccent}
          </span>
        </h1>
        <p className="text-slate-600 font-sans text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          {translations.heroDesc}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href="#onboard-form"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg text-xs md:text-sm shadow-md transition duration-200 inline-flex items-center gap-1"
          >
            {translations.tryFreeBtn}
            <ArrowRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOnboardComplete}
            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-lg text-xs md:text-sm shadow-md transition duration-200 inline-flex items-center gap-1"
          >
            {translations.visitAdminBtn}
          </button>
        </div>
      </div>

      {/* Feature Bento Grid */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">
            {translations.keyFeaturesHeading}
          </h2>
          <p className="text-slate-500 text-xs md:text-sm">
            {translations.keyFeaturesDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuresList.map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-4 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-slate-800 text-sm md:text-base">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Pricing Tiers */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-slate-800">
            {translations.plansHeading}
          </h2>
          <p className="text-slate-500 text-xs md:text-sm">
            {translations.plansDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plansData.map((plan, idx) => (
            <div 
              key={idx} 
              className={`bg-white rounded-xl shadow-sm border p-6 space-y-6 flex flex-col relative ${
                plan.popular ? 'border-emerald-500 ring-2 ring-emerald-500/10' : 'border-slate-100'
              }`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {translations.popularTag}
                </span>
              )}
              <div className="text-center space-y-1.5 border-b border-slate-100 pb-4">
                <h3 className="font-bold text-slate-800 text-sm md:text-base">
                  {plan.period}
                </h3>
                <span className="text-3xl font-bold text-emerald-700 block">{plan.price}</span>
                <span className="text-xs text-slate-400">{plan.month}</span>
              </div>

              <ul className="space-y-2 flex-grow">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex gap-2 text-xs text-slate-600 items-start">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleSelectPlan(plan.period)}
                className={`w-full text-center py-2.5 rounded font-semibold text-xs transition ${
                  plan.popular 
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {plan.btnText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Hotel Onboarding Form */}
      <div id="onboard-form" className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 md:p-8 max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-1 border-b border-slate-100 pb-4">
          <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider">{translations.registerTitle}</span>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800">
            {translations.registerHeading}
          </h2>
          <p className="text-slate-500 text-xs md:text-sm">
            {translations.registerDesc}
          </p>
        </div>

        {onboardedCode ? (
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl text-center space-y-4">
            <PlusCircle className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
            <div className="space-y-1">
              <h3 className="font-bold text-slate-800 text-base">{translations.successTitle}</h3>
              <p className="text-xs text-emerald-800 font-medium">
                {translations.successSubtitle}
              </p>
              <span className="inline-block bg-white text-emerald-700 border-2 border-emerald-200 font-bold px-4 py-1.5 rounded-lg font-mono text-sm shadow-inner uppercase">
                {onboardedCode}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {translations.successDesc}
            </p>
            <button
              type="button"
              onClick={onOnboardComplete}
              className="w-full bg-slate-900 text-white font-semibold py-2.5 rounded-lg text-xs hover:bg-slate-800 transition"
            >
              {translations.openDashboardBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleOnboard} className="space-y-4 text-xs font-sans">
            {errorMsg && <p className="text-red-500 font-semibold">{errorMsg}</p>}
            
            <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl flex items-center justify-between text-xs">
              <span className="text-slate-500 font-semibold">{translations.selectedPlanLabel}</span>
              <span className="bg-emerald-600 text-white font-bold px-3 py-1 rounded-full text-[10px] uppercase tracking-wider shadow-sm flex items-center gap-1">
                <Sparkles className="w-3 h-3 animate-pulse" /> {selectedPlan}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-500 font-semibold uppercase tracking-wider">{translations.hotelNameLabel}</label>
                <input 
                  type="text" 
                  placeholder={language === 'hi' ? "जैसे, ग्रैंड हेरिटेज रिज़ॉर्ट" : "e.g., Grand Heritage Resort"} 
                  value={hotelName} 
                  onChange={(e) => setHotelName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-500 font-semibold uppercase tracking-wider">{translations.cityLabel}</label>
                <input 
                  type="text" 
                  placeholder={language === 'hi' ? "जैसे, दिल्ली या नैनीताल" : "e.g., Delhi or Nainital"} 
                  value={city} 
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-500 font-semibold uppercase tracking-wider">{translations.phoneLabel}</label>
                <input 
                  type="tel" 
                  placeholder={language === 'hi' ? "जैसे, 9876543210" : "e.g., 9876543210"} 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-500 font-semibold uppercase tracking-wider">{translations.emailLabel}</label>
                <input 
                  type="email" 
                  placeholder={language === 'hi' ? "जैसे, contact@domain.com" : "e.g., contact@domain.com"} 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-slate-500 font-semibold uppercase tracking-wider">{translations.gstLabel}</label>
                <input 
                  type="text" 
                  placeholder="e.g., 05BBBBB6666G2Z8" 
                  value={gst} 
                  onChange={(e) => setGst(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg text-xs shadow-md transition duration-200"
            >
              {translations.onboardBtn}
            </button>
          </form>
        )}
      </div>

    </div>
  );
}
