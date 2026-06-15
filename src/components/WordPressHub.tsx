import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Settings, Eye, Globe, Code, FileText, CheckCircle2 } from 'lucide-react';
import { usePMS } from '../context/PMSContext';

export default function WordPressHub() {
  const { currentHotel, language } = usePMS();
  const [copied, setCopied] = useState(false);
  const [embedHeight, setEmbedHeight] = useState('750');
  const [embedWidth, setEmbedWidth] = useState('100');
  const [defaultTab, setDefaultTab] = useState('booking'); // booking, pms, marketing
  const [selectedStyle, setSelectedStyle] = useState('rounded-xl shadow-lg border-2 border-emerald-500/20');
  
  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://dsgroup.example.com';
  
  // Dynamic Iframe Code Generator based on options
  const targetPath = defaultTab === 'booking' ? `/hotel/${currentHotel.code}` : (defaultTab === 'pms' ? '/admin/dashboard' : '/');
  const embedSourceUrl = (defaultTab === 'booking' && currentHotel.customDomain) 
    ? `https://${currentHotel.customDomain}` 
    : `${appUrl}${targetPath}`;

  const embedCode = `<iframe 
  src="${embedSourceUrl}" 
  width="${embedWidth}%" 
  height="${embedHeight}px" 
  style="border: none; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); overflow: hidden;"
  allow="camera; microphone; geolocation"
  loading="lazy">
</iframe>`;

  const copyEmbedCode = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const translations = {
    badge: "WordPress Integration Engine",
    mainHeading: language === 'hi' ? "वर्डप्रेस में कैसे लाइव करें?" : "How to Live on WordPress",
    introDesc: language === 'hi'
      ? "DS Group को अपनी स्वयं की वर्डप्रेस वेबसाइट या ब्लॉग में अपडेट करना बहुत आसान है। इस हब के माध्यम से आप सीधे अपनी वेबसाइट पर डायरेक्ट बुकिंग विजेट, होटल प्रोफाइल, या पूर्ण एडमिन पीएमएस डैशबोर्ड को एक साधारण वर्डप्रेस प्लगइन या कस्टम HTML ब्लॉक में जोड़कर लाइव कर सकते हैं।"
      : "Integrating your DS Group suite onto your self-owned WordPress website or blog is extremely plain. Through this hub, you can embed room direct booking engines, hotel profile cards, or even the full-fledged admin property workspace using standard WordPress blocks or Custom HTML snippets.",
    configTitle: language === 'hi' ? "1. विजेट कॉन्फ़िगरेशन" : "1. Widget Configuration",
    defaultView: language === 'hi' ? "डिफ़ॉल्ट लैंडिंग पृष्ठ (Default View)" : "Default Landing Page Panel",
    iframeHeight: language === 'hi' ? "आईफ़्रेम की ऊँचाई (IFrame Height)" : "Iframe Container Height",
    autoIframeCode: language === 'hi' ? "ऑटो-जेनरेटेड आईफ़्रेम कोड (Copy IFrame Integration Code)" : "Auto-Generated Responsive HTML Embed",
    cameraNote: language === 'hi' 
      ? "* ध्यान दें: आधार तस्वीर eKYC सिमुलेशन हेतु कैमरा (camera) अनुमति समर्थित है।"
      : "* Notice: Fully supports local device camera capture for seamless biometric Aadhaar eKYC scan simulation.",
    guideTitle: language === 'hi' ? "2. वर्डप्रेस पर लाइव करने के चरण" : "2. WordPress Deployment Steps",
    simulatorTitle: "Live WordPress Simulator",
    simActiveEmbed: "Active Embed",
    simSuccessTitle: language === 'hi' ? "प्रवेश सफल! (DS Group लाइव है)" : "Integration Active! (DS Group is Live)",
    simSuccessDesc: language === 'hi'
      ? "आपकी वर्डप्रेस वेबसाइट सक्रिय रूप से लोड हो रही है: "
      : "Your website is actively rendering the dynamic panel: ",
    simTips: language === 'hi'
      ? "Left साइड सेटिंग्स बदलने से सिम्युलेटेड आईफ़्रेम ऑटोमैटिक अपडेट होगा!"
      : "Adjust variables on the left controls to preview live iframe shifts instantly!",
    wpEditPage: 'Edit Page: "Online Reservation Desk"',
    wpPublished: "Published",
    wpFullWidth: "Full Width",
    wpSlug: "/booking-desk",
    copyCode: language === 'hi' ? "कोड कॉपी करें" : "Copy Code",
    copied: "Copied!"
  };

  const stepsList = [
    {
      step: "01",
      title: language === 'hi' ? "कस्टम HTML ब्लॉक जोड़ें" : "Add Custom HTML Block",
      dec: language === 'hi'
        ? "अपने वर्डप्रेस एडमिन डैशबोर्ड (WP Admin) में लॉग इन करें। उस पेज या पोस्ट को एडिट करें जहाँ आप बुकिंग विजेट दिखाना चाहते हैं, और '+' चिन्ह पर क्लिक करके 'Custom HTML' ब्लॉक सर्च करके डालें।"
        : "Log in to your WordPress dashboard (WP Admin). Edit the target page or template, click the '+' sign, and add a 'Custom HTML' structure block."
    },
    {
      step: "02",
      title: language === 'hi' ? "आईफ़्रेम कोड पेस्ट करें" : "Paste the Computed IFrame",
      dec: language === 'hi'
        ? "ऊपर कॉन्फ़िगर किए गए हरे आईफ़्रेम बॉक्स से कोड कॉपी करें और उसे वर्डप्रेस के कस्टम HTML इनपुट एरिया में सीधे पेस्ट कर दें।"
        : "Copy the computed iframe code from our configurator on the left, and paste it directly into the WordPress Custom HTML input body."
    },
    {
      step: "03",
      title: language === 'hi' ? "बुस्टिंग प्लगइन्स का उपयोग" : "Optimize with Responsive Wrapper",
      dec: language === 'hi'
        ? "यदि आप ऑटो-हाइट (Fluid height adjustment) या मोबाइल के लिए रिस्पॉन्सिव जूम सपोर्ट चाहते हैं, तो वर्डप्रेस प्लगइन्स स्टोर पर जाकर 'Advanced iframe' या 'Iframe Manager' प्लगइन इंस्टॉल करें और उसमें इस यूआरएल को सेट करें।"
        : "For responsive content fit and mobile scaling support, install standard plugins like 'Advanced iFrame' or any iframe manager plugin, set src to our portal URL."
    },
    {
      step: "04",
      title: language === 'hi' ? "लिंक लाइव और टेस्ट करें" : "Verify and Publish",
      dec: language === 'hi'
        ? "पेज पब्लिश करें और उसे अपने डोमेन पर लाइव व्यू देखें। आपका पूर्ण डायरेक्ट बुकिंग पैनल और होटल पीएमएस वर्डप्रेस के अंदर सुचारू रूप से कार्य करेगा।"
        : "Click publish to save changes! Launch the page on your domain. Your direct guests can now book rooms seamlessly which aggregates in real-time onto your PMS."
    }
  ];

  return (
    <div id="wordpress-hub-root" className="space-y-8">
      {/* Introduction Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 bg-emerald-600 rounded-2xl p-6 md:p-8 text-white shadow-xl">
        <span className="bg-emerald-500/30 text-emerald-100 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider">
          {translations.badge}
        </span>
        <h1 className="text-2xl md:text-3xl font-heading font-semibold mt-3 text-white">
          {translations.mainHeading}
        </h1>
        <p className="text-emerald-100 mt-2 max-w-3xl text-sm md:text-base leading-relaxed">
          {translations.introDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive Configuration & Code */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-semibold text-slate-800">
                  {translations.configTitle}
                </h2>
              </div>
              {currentHotel.customDomain && (
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1 animate-pulse">
                  🌐 Live Domain Mapped: <strong className="font-mono text-emerald-800">{currentHotel.customDomain}</strong>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  {translations.defaultView}
                </label>
                <select 
                  value={defaultTab} 
                  onChange={(e) => setDefaultTab(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="booking">Direct Guest Booking Portal (/hotel/code)</option>
                  <option value="pms">Hotel Admin Dashboard (/admin)</option>
                  <option value="marketing">B2B Corporate Front-Site (/)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  {translations.iframeHeight}
                </label>
                <select 
                  value={embedHeight} 
                  onChange={(e) => setEmbedHeight(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="600">600px (Compact Widget)</option>
                  <option value="750">750px (Recommended Height)</option>
                  <option value="900">900px (Extended view for calendars)</option>
                  <option value="1200">1200px (Full page feel)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {translations.autoIframeCode}
                </label>
                <button
                  type="button"
                  onClick={copyEmbedCode}
                  className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-semibold"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      {translations.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      {translations.copyCode}
                    </>
                  )}
                </button>
              </div>
              <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-emerald-400 overflow-x-auto border border-slate-800 leading-relaxed shadow-inner">
                {embedCode}
              </div>
              <p className="text-slate-400 text-xs mt-2">
                {translations.cameraNote}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Globe className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-semibold text-slate-800">
                {translations.guideTitle}
              </h2>
            </div>

            <div className="flow-root">
              <ul className="-mb-8">
                {stepsList.map((item, idx) => (
                  <li key={item.step}>
                    <div className="relative pb-8">
                      {idx !== 3 && (
                        <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-100" aria-hidden="true" />
                      )}
                      <div className="relative flex space-x-3 items-start">
                        <div>
                          <span className="h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold text-xs ring-8 ring-white">
                            {item.step}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0 pt-1.5 pl-2">
                          <h3 className="text-sm font-semibold text-slate-800">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            {item.dec}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Live Interactive WordPress Simulator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400"></span>
                <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
                <span className="h-3 w-3 rounded-full bg-green-400"></span>
              </div>
              <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                <Globe className="w-3 h-3 text-emerald-600" />
                {translations.simulatorTitle}
              </span>
            </div>

            {/* Simulated WP Page */}
            <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden text-slate-800 text-xs font-sans">
              
              {/* WP Admin Top Bar */}
              <div className="bg-[#1d2327] text-slate-300 py-1.5 px-3 flex items-center justify-between font-medium">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-white">❖ My WordPress Site</span>
                  <span>Dashboard</span>
                  <span>Visit Site</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Howdy, Administrator</span>
                  <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                </div>
              </div>

              {/* WordPress Site Front Container */}
              <div className="p-4 bg-[#f0f0f1]">
                <div className="bg-white p-4 rounded border border-slate-200 space-y-3">
                  <div>
                    <h2 className="text-md font-bold text-slate-800 flex items-center gap-2">
                      <span className="bg-[#1d2327] text-teal-400 text-[10px] py-0.5 px-1.5 rounded uppercase font-bold font-mono">WP Admin Block</span>
                      {translations.wpEditPage}
                    </h2>
                    <div className="flex gap-2 mt-2 text-[10px] text-slate-500">
                      <span>Status: <b className="text-emerald-600">{translations.wpPublished}</b></span>
                      <span>Format: <b>{translations.wpFullWidth}</b></span>
                      <span>Slug: <b>{translations.wpSlug}</b></span>
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  {/* WordPress Custom HTML Block Output Simulation */}
                  <div className="space-y-2">
                    <div className="bg-slate-50 p-2.5 rounded border border-dashed border-emerald-500/50 relative">
                      <div className="absolute top-1.5 right-2 bg-emerald-500 text-white text-[8px] font-bold px-1 rounded uppercase font-mono tracking-wider">
                        {translations.simActiveEmbed}
                      </div>
                      <p className="text-[10px] text-slate-500 font-semibold mb-1">
                        [Embedded Custom HTML Block Output below]
                      </p>

                      {/* Main Iframe Simulation Box */}
                      <div className="border border-slate-200 bg-white rounded-lg overflow-hidden flex flex-col" style={{ height: '360px' }}>
                        <div className="bg-slate-100 border-b border-slate-200 px-3 py-1 flex items-center justify-between text-[10px] text-slate-500">
                          <span className="truncate">Iframe Sandbox: {embedSourceUrl}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </div>
                        
                        <div className="flex-1 overflow-y-auto bg-slate-50 p-3 space-y-3 flex flex-col justify-center items-center text-center">
                          <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-bounce" />
                          <div>
                            <p className="font-bold text-slate-800 text-sm">{translations.simSuccessTitle}</p>
                            <p className="text-slate-500 text-xs mt-1 max-w-sm">
                              {translations.simSuccessDesc}<b>{defaultTab === 'booking' ? 'Direct Booking Engine' : (defaultTab === 'pms' ? 'PMS Admin software' : 'Marketing Site')}</b>.
                            </p>
                          </div>
                          
                          <div className="bg-emerald-50 text-emerald-800 text-[10px] p-2 rounded-lg border border-emerald-100 max-w-xs leading-relaxed">
                            💡 {translations.simTips}
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 italic">
                    Wordpress Content Editor - Page ID #2458
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
