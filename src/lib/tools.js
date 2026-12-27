export const CATEGORIES = {
  finance: {
    en: { name: 'Finance Calculators', desc: 'EMI, SIP, GST, tax and investment calculators' },
    hi: { name: 'फाइनेंस कैलकुलेटर', desc: 'EMI, SIP, GST, टैक्स और निवेश कैलकुलेटर' },
  },
  image: {
    en: { name: 'Image Tools', desc: 'Compress, resize and convert images' },
    hi: { name: 'इमेज टूल', desc: 'इमेज कंप्रेस, रिसाइज़ और कन्वर्ट करें' },
  },
  pdf: {
    en: { name: 'PDF Tools', desc: 'Merge, split and compress PDFs' },
    hi: { name: 'पीडीएफ टूल', desc: 'पीडीएफ मर्ज, स्प्लिट और कंप्रेस करें' },
  },
  utility: {
    en: { name: 'Utility Calculators', desc: 'Age, percentage and other calculators' },
    hi: { name: 'यूटिलिटी कैलकुलेटर', desc: 'आयु, प्रतिशत और अन्य कैलकुलेटर' },
  },
};

export const TOOLS = [
  // ---- Finance
  {
    slug: 'emi-calculator',
    category: 'finance',
    en: {
      name: 'EMI Calculator',
      title: 'EMI Calculator - Home, Car & Personal Loan EMI Calculator India',
      description: 'Instantly calculate your monthly loan EMI, total interest, and total payment.',
      faqs: [['How is EMI calculated?', 'EMI = P × r × (1+r)^n / ((1+r)^n - 1), where P is loan amount, r is monthly interest rate, and n is tenure in months.']],
    },
    hi: {
      name: 'EMI कैलकुलेटर',
      title: 'EMI कैलकुलेटर - होम, कार और पर्सनल लोन EMI कैलकुलेटर',
      description: 'अपने लोन की मासिक EMI, कुल ब्याज और कुल भुगतान तुरंत कैलकुलेट करें।',
      faqs: [['EMI कैसे कैलकुलेट होती है?', 'EMI = P × r × (1+r)^n / ((1+r)^n - 1), जहाँ P लोन राशि, r मासिक ब्याज दर और n महीनों की संख्या है।']],
    },
    keywords: ['emi calculator', 'home loan emi calculator', 'loan emi calculator', 'emi kaise nikale', 'loan kist'],
  },
  {
    slug: 'sip-calculator',
    category: 'finance',
    en: {
      name: 'SIP Calculator',
      title: 'SIP Calculator - Mutual Fund SIP Returns Calculator',
      description: 'Calculate future value and expected returns from your monthly SIP investments.',
      faqs: [['What is SIP?', 'A Systematic Investment Plan (SIP) lets you invest a fixed amount in mutual funds every month.']],
    },
    hi: {
      name: 'SIP कैलकुलेटर',
      title: 'SIP कैलकुलेटर - म्यूचुअल फंड SIP रिटर्न कैलकुलेटर',
      description: 'मासिक SIP निवेश से भविष्य की वैल्यू और अनुमानित रिटर्न कैलकुलेट करें।',
      faqs: [['SIP क्या है?', 'सिस्टमैटिक इन्वेस्टमेंट प्लान (SIP) में आप हर महीने म्यूचुअल फंड में एक निश्चित राशि निवेश करते हैं।']],
    },
    keywords: ['sip calculator', 'mutual fund sip calculator', 'sip return kaise nikale', 'monthly sip'],
  },
  {
    slug: 'gst-calculator',
    category: 'finance',
    en: {
      name: 'GST Calculator',
      title: 'GST Calculator India - Add or Remove GST',
      description: 'Add or remove GST from any amount with CGST and SGST breakup.',
      faqs: [['How is GST calculated?', 'To add GST: Amount × Rate / 100. To remove GST: Amount × Rate / (100 + Rate).']],
    },
    hi: {
      name: 'GST कैलकुलेटर',
      title: 'GST कैलकुलेटर - GST जोड़ें या हटाएं',
      description: 'किसी भी राशि में CGST/SGST विवरण के साथ GST जोड़ें या हटाएं।',
      faqs: [['GST कैसे निकाला जाता है?', 'GST जोड़ने के लिए: राशि × दर / 100। GST हटाने के लिए: राशि × दर / (100 + दर)।']],
    },
    keywords: ['gst calculator', 'gst calculator india', 'gst kaise nikale', 'cgst sgst'],
  },
  {
    slug: 'income-tax-calculator',
    category: 'finance',
    en: {
      name: 'Income Tax Calculator',
      title: 'Income Tax Calculator - New Tax Regime India',
      description: 'Calculate your income tax liability under the New Tax Regime.',
      faqs: [['What is the standard deduction?', 'Under the New Tax Regime, salaried individuals get a standard deduction of ₹75,000 (verify with official tax rules).']],
    },
    hi: {
      name: 'इनकम टैक्स कैलकुलेटर',
      title: 'इनकम टैक्स कैलकुलेटर - न्यू टैक्स रिजीम',
      description: 'न्यू टैक्स रिजीम के अनुसार अपना इनकम टैक्स कैलकुलेट करें।',
      faqs: [['स्टैंडर्ड डिडक्शन कितना है?', 'न्यू टैक्स रिजीम में वेतनभोगी कर्मचारियों के लिए ₹75,000 का स्टैंडर्ड डिडक्शन मिलता है।']],
    },
    keywords: ['income tax calculator', 'new regime tax calculator', 'tax kaise nikale', 'income tax slab'],
  },
  {
    slug: 'fd-calculator',
    category: 'finance',
    en: {
      name: 'FD Calculator',
      title: 'FD Calculator - Fixed Deposit Maturity & Interest Calculator',
      description: 'Calculate your Fixed Deposit maturity amount and total interest earned.',
      faqs: [['Does FD interest compound?', 'Most banks use quarterly compounding for Fixed Deposits.']],
    },
    hi: {
      name: 'FD कैलकुलेटर',
      title: 'FD कैलकुलेटर - 1 लाख / 50 हजार FD का 5-10 साल का ब्याज व मासिक भुगतान जानें',
      description: 'अपनी फिक्स्ड डिपॉजिट (FD) की मैच्योरिटी राशि, मासिक ब्याज और 5-10 साल का कुल रिटर्न तुरंत कैलकुलेट करें।',
      faqs: [
        ['1 लाख की FD पर 5 साल में कितना ब्याज मिलता है?', '7% सालाना ब्याज दर (तिमाही कंपाउंडिंग) पर ₹1,00,000 की FD 5 साल में लगभग ₹1,41,478 हो जाती है (₹41,478 ब्याज)।'],
        ['क्या FD पर मासिक ब्याज (Monthly Payout) मिल सकता है?', 'हाँ, अधिकांश बैंक तिमाही या मासिक ब्याज भुगतान (Monthly Income FD) का विकल्प देते हैं।'],
      ],
    },
    keywords: ['fd calculator', 'fixed deposit interest calculator', 'fd ka byaj kaise nikale', 'fd maturity'],
  },
  {
    slug: 'ppf-calculator',
    category: 'finance',
    en: {
      name: 'PPF Calculator',
      title: 'PPF Calculator - PPF Maturity Amount Calculator',
      description: 'Calculate your Public Provident Fund (PPF) maturity amount on yearly deposits.',
      faqs: [['What is the PPF lock-in period?', 'PPF has a lock-in period of 15 years.']],
    },
    hi: {
      name: 'PPF कैलकुलेटर',
      title: 'PPF कैलकुलेटर - PPF मैच्योरिटी राशि कैलकुलेटर',
      description: 'वार्षिक PPF जमा पर अपनी मैच्योरिटी राशि कैलकुलेट करें।',
      faqs: [['PPF का लॉक-इन पीरियड कितना है?', 'PPF का लॉक-इन पीरियड 15 साल का होता है।']],
    },
    keywords: ['ppf calculator', 'ppf maturity calculator', 'ppf me kitna milega', 'ppf byaj'],
  },

  // ---- Image
  {
    slug: 'image-compressor',
    category: 'image',
    en: {
      name: 'Image Compressor',
      title: 'Image Compressor - Compress Images to Target Size (KB)',
      description: 'Compress images to a target size in KB directly in your browser.',
      faqs: [['Are my images uploaded to a server?', 'No. Compression happens 100% locally in your browser.']],
    },
    hi: {
      name: 'इमेज कंप्रेसर',
      title: 'इमेज कंप्रेसर - इमेज को टारगेट साइज़ (KB) तक कंप्रेस करें',
      description: 'अपने ब्राउज़र में ही इमेज को मनचाहे KB साइज़ तक कंप्रेस करें।',
      faqs: [['क्या मेरी इमेज सर्वर पर अपलोड होती है?', 'नहीं। इमेज कंप्रेशन 100% आपके ब्राउज़र में ही होता है।']],
    },
    keywords: ['image compressor', 'compress image to kb', 'photo ka size kam kaise kare', '20kb 50kb photo'],
  },
  {
    slug: 'image-resizer',
    category: 'image',
    en: {
      name: 'Image Resizer',
      title: 'Image Resizer - Resize Image Width & Height Online',
      description: 'Resize image width and height in pixels with aspect ratio lock.',
      faqs: [['Does it keep the aspect ratio?', 'Yes, you can lock the aspect ratio to prevent stretching.']],
    },
    hi: {
      name: 'इमेज रिसाइज़र',
      title: 'इमेज रिसाइज़र - इमेज की चौड़ाई और ऊंचाई बदलें',
      description: 'आस्पेक्ट रेशियो लॉक के साथ इमेज की चौड़ाई और ऊंचाई पिक्सल में बदलें।',
      faqs: [['क्या यह आस्पेक्ट रेशियो बनाए रखता है?', 'हाँ, आप इमेज को खिंचने से बचाने के लिए आस्पेक्ट रेशियो लॉक कर सकते हैं।']],
    },
    keywords: ['image resizer', 'resize image pixels', 'photo resize kaise kare', 'ssc upsc photo size'],
  },
  {
    slug: 'jpg-to-png',
    category: 'image',
    en: {
      name: 'JPG to PNG Converter',
      title: 'Free JPG to PNG Converter Online - Instant, No Upload (PNG, JPG, WebP)',
      description: 'Convert JPG, PNG, WebP, AVIF, and BMP images instantly in your browser with quality, rotation, and background color controls.',
      faqs: [['Which formats are supported?', 'JPG, PNG, WebP, AVIF, and BMP are supported 100% locally in your browser.']],
    },
    hi: {
      name: 'JPG से PNG कन्वर्टर',
      title: 'JPG से PNG कन्वर्टर - इमेज फॉर्मेट बदलें',
      description: 'JPG, PNG और WebP इमेज को एक फॉर्मेट से दूसरे फॉर्मेट में बदलें।',
      faqs: [['कौन से फॉर्मेट सपोर्टेड हैं?', 'आपके ब्राउज़र में JPG, PNG और WebP फॉर्मेट सपोर्टेड हैं।']],
    },
    keywords: ['jpg to png', 'png to jpg', 'image converter', 'photo format kaise badle'],
  },
  {
    slug: 'image-to-pdf',
    category: 'image',
    en: {
      name: 'Image to PDF',
      title: 'Image to PDF Converter - Combine Images into PDF',
      description: 'Convert one or more images into a single PDF document.',
      faqs: [['Can I combine multiple images?', 'Yes, select multiple images and they will be combined into one PDF.']],
    },
    hi: {
      name: 'इमेज से PDF',
      title: 'इमेज से PDF कन्वर्टर - इमेज को PDF में बदलें',
      description: 'एक या अधिक इमेज को एक ही PDF डॉक्यूमेंट में बदलें।',
      faqs: [['क्या मैं कई इमेज जोड़ सकता हूँ?', 'हाँ, एक से अधिक इमेज चुनें और वे एक PDF में जुड़ जाएंगी।']],
    },
    keywords: ['image to pdf', 'jpg to pdf', 'photo se pdf kaise banaye'],
  },

  // ---- PDF
  {
    slug: 'merge-pdf',
    category: 'pdf',
    en: {
      name: 'Merge PDF',
      title: 'Merge PDF - Combine Multiple PDF Files Online',
      description: 'Combine multiple PDF files into a single PDF document.',
      faqs: [['Is there a file limit?', 'Everything runs in your browser, so it depends only on your device memory.']],
    },
    hi: {
      name: 'PDF मर्ज करें',
      title: 'PDF मर्ज करें - कई PDF फाइलों को एक में जोड़ें',
      description: 'कई PDF फाइलों को एक ही PDF डॉक्यूमेंट में जोड़ें।',
      faqs: [['क्या फाइलों की कोई सीमा है?', 'सब कुछ आपके ब्राउज़र में चलता है, इसलिए यह केवल आपके डिवाइस की मेमोरी पर निर्भर करता है।']],
    },
    keywords: ['merge pdf', 'combine pdf', 'do pdf ko ek kaise kare', 'pdf jode'],
  },
  {
    slug: 'split-pdf',
    category: 'pdf',
    en: {
      name: 'Split PDF',
      title: 'Split PDF - Extract Pages from PDF Online',
      description: 'Extract specific pages or page ranges from a PDF file.',
      faqs: [['How do I specify pages?', 'Enter page numbers or ranges like 1-3, 5, 7-9.']],
    },
    hi: {
      name: 'PDF स्प्लिट करें',
      title: 'PDF स्प्लिट करें - PDF से पेज निकालें',
      description: 'किसी PDF फाइल से चुनिंदा पेज या पेज रेंज निकालें।',
      faqs: [['पेज नंबर कैसे दर्ज करें?', '1-3, 5, 7-9 जैसे पेज नंबर या रेंज दर्ज करें।']],
    },
    keywords: ['split pdf', 'extract pdf pages', 'pdf se page kaise nikale', 'pdf alag kare'],
  },
  {
    slug: 'compress-pdf',
    category: 'pdf',
    en: {
      name: 'Compress PDF',
      title: 'Compress PDF - Reduce PDF File Size Online',
      description: 'Reduce PDF file size directly in your browser.',
      faqs: [['How does browser PDF compression work?', 'It strips unused metadata and optimizes object streams locally.']],
    },
    hi: {
      name: 'PDF कंप्रेस करें',
      title: 'PDF कंप्रेस करें - PDF फाइल का साइज़ कम करें',
      description: 'सीधे अपने ब्राउज़र में PDF फाइल का साइज़ कम करें।',
      faqs: [['ब्राउज़र में PDF कंप्रेशन कैसे काम करता है?', 'यह अनावश्यक मेटाडेटा हटाकर फाइल को लोकल रूप से ऑप्टिमाइज़ करता है।']],
    },
    keywords: ['compress pdf', 'reduce pdf size', 'pdf ka size kam kaise kare', '100kb 200kb pdf'],
  },
  {
    slug: 'edit-pdf',
    category: 'pdf',
    en: {
      name: 'Edit PDF Text',
      title: 'Edit PDF Text Online Free - Change Name, Address & Text Without Losing Format',
      description: 'Click any text in your PDF to edit or replace it while keeping the original layout, background, and formatting.',
      faqs: [
        ['Does it permanently remove the old text?', 'Yes. It uses true PDF redaction and a clean rewrite so the original text is removed, not just hidden under a white box.'],
        ['Can I edit in Hindi and English?', 'Yes. Both English and Hindi (Devanagari) text replacements are supported directly in your browser.'],
      ],
    },
    hi: {
      name: 'PDF टेक्स्ट एडिटर',
      title: 'PDF टेक्स्ट एडिटर - बिना फॉर्मेट बदले नाम, पता और टेक्स्ट बदलें',
      description: 'अपने PDF में किसी भी टेक्स्ट पर क्लिक करके उसे बदलें — मूल लेआउट, बैकग्राउंड और फॉर्मेटिंग सुरक्षित रखते हुए।',
      faqs: [
        ['क्या पुराना टेक्स्ट पूरी तरह हट जाता है?', 'हाँ। यह असली PDF रिडैक्शन और क्लीन सेव का उपयोग करता है, इसलिए पुराना टेक्स्ट छिपता नहीं बल्कि पूरी तरह हट जाता है।'],
        ['क्या मैं हिंदी और अंग्रेजी दोनों में एडिट कर सकता हूँ?', 'हाँ। आपके ब्राउज़र में अंग्रेजी और हिंदी (देवनागरी) दोनों सपोर्टेड हैं।'],
      ],
    },
    keywords: ['edit pdf', 'edit pdf text', 'pdf editor online free', 'change text in pdf', 'pdf edit kaise kare'],
  },

  // ---- Utility
  {
    slug: 'age-calculator',
    category: 'utility',
    en: {
      name: 'Age Calculator',
      title: 'Age Calculator - Calculate Exact Age from Date of Birth',
      description: 'Calculate your exact age in years, months, and days from your date of birth.',
      faqs: [['How is exact age calculated?', 'It computes the exact difference between your date of birth and today in years, months, and days.']],
    },
    hi: {
      name: 'आयु कैलकुलेटर',
      title: 'आयु कैलकुलेटर - जन्म तिथि से सटीक उम्र निकालें',
      description: 'अपनी जन्म तिथि से साल, महीने और दिनों में सटीक उम्र निकालें।',
      faqs: [['सटीक उम्र कैसे निकाली जाती है?', 'यह आपकी जन्म तिथि और आज की तारीख के बीच का सटीक अंतर साल, महीने और दिनों में दिखाता है।']],
    },
    keywords: ['age calculator', 'date of birth calculator', 'umra kaise nikale', 'age kaise nikale'],
  },
  {
    slug: 'percentage-calculator',
    category: 'utility',
    en: {
      name: 'Percentage Calculator',
      title: 'Percentage Calculator - Calculate Percentages Online',
      description: 'Instantly calculate X% of Y or find what percentage X is of Y.',
      faqs: [['What is the percentage formula?', 'Percentage = (Value / Total) × 100.']],
    },
    hi: {
      name: 'प्रतिशत कैलकुलेटर',
      title: 'प्रतिशत कैलकुलेटर - प्रतिशत तुरंत निकालें',
      description: 'X का Y% कितना होता है या X, Y का कितना प्रतिशत है, तुरंत निकालें।',
      faqs: [['प्रतिशत का फॉर्मूला क्या है?', 'प्रतिशत = (मान / कुल) × 100।']],
    },
    keywords: ['percentage calculator', 'calculate percentage', 'percentage kaise nikale', 'pratishat kaise nikale'],
  },
  {
    slug: 'json-formatter',
    category: 'utility',
    en: {
      name: 'JSON Formatter',
      title: 'JSON Formatter & Validator - Beautify and Minify JSON Online',
      description: 'Format, validate, minify, and copy JSON data instantly in your browser.',
      faqs: [['Is my JSON data sent to a server?', 'No. All JSON formatting and validation runs 100% locally in your browser.']],
    },
    hi: {
      name: 'JSON फ़ॉर्मेटर',
      title: 'JSON फ़ॉर्मेटर और वैलिडेटर - JSON को सुंदर और मिनिफाई करें',
      description: 'अपने ब्राउज़र में तुरंत JSON डेटा को फ़ॉर्मेट, वैलिडेट, मिनिफाई और कॉपी करें।',
      faqs: [['क्या मेरा JSON डेटा सर्वर पर भेजा जाता है?', 'नहीं। सभी JSON फ़ॉर्मेटिंग और वैलिडेशन 100% आपके ब्राउज़र में ही होते हैं।']],
    },
    keywords: ['json formatter', 'json validator', 'json beautifier', 'json minifier'],
  },
  {
    slug: 'word-counter',
    category: 'utility',
    en: {
      name: 'Word & Character Counter',
      title: 'Word Counter & Case Converter - Count Words, Characters & Reading Time',
      description: 'Count words, characters, sentences, paragraphs, and convert text case instantly.',
      faqs: [['Does it work with Hindi text?', 'Yes, it accurately counts both English and Hindi words, sentences, and characters.']],
    },
    hi: {
      name: 'वर्ड और कैरेक्टर काउंटर',
      title: 'वर्ड काउंटर - शब्द, अक्षर, वाक्य और पढ़ने का समय गिनें',
      description: 'टेक्स्ट के शब्द, अक्षर, वाक्य, पैराग्राफ गिनें और केस बदलें।',
      faqs: [['क्या यह हिंदी टेक्स्ट पर काम करता है?', 'हाँ, यह अंग्रेजी और हिंदी दोनों शब्दों और वाक्यों को सटीक गिनता है।']],
    },
    keywords: ['word counter', 'character counter', 'case converter', 'shabd kaise gine'],
  },
  {
    slug: 'password-generator',
    category: 'utility',
    en: {
      name: 'Password Generator',
      title: 'Strong Password Generator - Create Secure Random Passwords Online',
      description: 'Generate strong, cryptographically random passwords directly in your browser.',
      faqs: [['Are generated passwords stored anywhere?', 'Never. Passwords are generated locally using your browser Web Crypto API.']],
    },
    hi: {
      name: 'पासवर्ड जनरेटर',
      title: 'मजबूत पासवर्ड जनरेटर - सुरक्षित रैंडम पासवर्ड बनाएं',
      description: 'अपने ब्राउज़र में तुरंत मजबूत और सुरक्षित रैंडम पासवर्ड बनाएं।',
      faqs: [['क्या बनाए गए पासवर्ड कहीं सेव होते हैं?', 'नहीं। पासवर्ड आपके ब्राउज़र में लोकल रूप से बनते हैं और कहीं नहीं भेजे जाते।']],
    },
    keywords: ['password generator', 'strong password', 'random password', 'majboot password kaise banaye'],
  },
  {
    slug: 'base64-encoder',
    category: 'utility',
    en: {
      name: 'Base64 Encoder / Decoder',
      title: 'Base64 Encoder & Decoder - Convert Text to Base64 Online',
      description: 'Encode text to Base64 or decode Base64 strings back to UTF-8 text.',
      faqs: [['Does it support UTF-8 and Hindi?', 'Yes, it properly encodes and decodes UTF-8 characters including Hindi and emojis.']],
    },
    hi: {
      name: 'Base64 एनकोडर / डिकोडर',
      title: 'Base64 एनकोडर और डिकोडर - टेक्स्ट को Base64 में बदलें',
      description: 'टेक्स्ट को Base64 में एनकोड करें या Base64 स्ट्रिंग को वापस टेक्स्ट में डिकोड करें।',
      faqs: [['क्या यह UTF-8 और हिंदी सपोर्ट करता है?', 'हाँ, यह हिंदी और इमोजी सहित सभी UTF-8 अक्षरों को सपोर्ट करता है।']],
    },
    keywords: ['base64 encoder', 'base64 decoder', 'base64 online'],
  },
  {
    slug: 'bmi-calculator',
    category: 'utility',
    en: {
      name: 'BMI Calculator',
      title: 'BMI Calculator - Body Mass Index & Healthy Weight Range',
      description: 'Calculate your Body Mass Index (BMI) in Metric or Imperial units with your healthy weight range.',
      faqs: [['What is a healthy BMI?', 'A BMI between 18.5 and 24.9 is considered a normal healthy weight range.']],
    },
    hi: {
      name: 'BMI कैलकुलेटर',
      title: 'BMI कैलकुलेटर - बॉडी मास इंडेक्स और स्वस्थ वजन जानें',
      description: 'मेट्रिक या इम्पीरियल यूनिट में अपना BMI और स्वस्थ वजन की रेंज तुरंत निकालें।',
      faqs: [['स्वस्थ BMI कितना होता है?', '18.5 से 24.9 के बीच का BMI सामान्य और स्वस्थ माना जाता है।']],
    },
    keywords: ['bmi calculator', 'body mass index', 'healthy weight calculator', 'vajan aur height check'],
  },
  {
    slug: 'unit-converter',
    category: 'utility',
    en: {
      name: 'Unit Converter',
      title: 'Unit Converter - Length, Weight, Temperature, Speed & Data',
      description: 'Convert between length, weight, temperature, speed, and data storage units instantly.',
      faqs: [['Which unit categories are included?', 'Length, Weight, Data Storage, Speed, and Temperature (C/F/K).']],
    },
    hi: {
      name: 'यूनिट कन्वर्टर',
      title: 'यूनिट कन्वर्टर - लंबाई, वजन, तापमान, स्पीड और डेटा बदलें',
      description: 'लंबाई, वजन, तापमान, स्पीड और डेटा स्टोरेज की इकाइयों को तुरंत बदलें।',
      faqs: [['कौन सी श्रेणियां शामिल हैं?', 'लंबाई, वजन, डेटा स्टोरेज, स्पीड और तापमान (C/F/K)।']],
    },
    keywords: ['unit converter', 'km to miles', 'kg to lb', 'celsius to fahrenheit'],
  },
  {
    slug: 'pdf-to-jpg',
    category: 'pdf',
    en: {
      name: 'PDF to JPG / PNG',
      title: 'PDF to JPG & PNG Converter - Convert PDF Pages to HD Images',
      description: 'Render every PDF page into crisp HD JPG or PNG images directly in your browser.',
      faqs: [['Are my PDF files uploaded?', 'No. All PDF pages are rendered locally in your browser using WebAssembly.']],
    },
    hi: {
      name: 'PDF से JPG / PNG',
      title: 'PDF से JPG और PNG कन्वर्टर - PDF पेज को HD इमेज में बदलें',
      description: 'सीधे अपने ब्राउज़र में हर PDF पेज को साफ HD JPG या PNG इमेज में बदलें।',
      faqs: [['क्या मेरी PDF फाइल अपलोड होती है?', 'नहीं। सभी PDF पेज आपके ब्राउज़र में ही लोकल रूप से कन्वर्ट होते हैं।']],
    },
    keywords: ['pdf to jpg', 'pdf to png', 'pdf to image', 'pdf se photo kaise banaye'],
  },
  {
    slug: 'text-to-speech',
    category: 'utility',
    en: {
      name: 'Text to Speech (TTS)',
      title: 'Text to Speech Online - Free English & Hindi Voice Reader',
      description: 'Listen to any English or Hindi text aloud using your browser speech synthesis with speed and pitch controls.',
      faqs: [['Does it support Hindi voices?', 'Yes, select Hindi (India) to listen to Devanagari text using your browser voices.']],
    },
    hi: {
      name: 'टेक्स्ट टू स्पीच (TTS)',
      title: 'टेक्स्ट टू स्पीच ऑनलाइन - मुफ़्त हिंदी और अंग्रेजी वॉइस रीडर',
      description: 'स्पीड और पिच कंट्रोल के साथ किसी भी अंग्रेजी या हिंदी टेक्स्ट को आवाज़ में सुनें।',
      faqs: [['क्या इसमें हिंदी आवाज़ उपलब्ध है?', 'हाँ, हिंदी (भारत) चुनकर आप देवनागरी टेक्स्ट को आवाज़ में सुन सकते हैं।']],
    },
    keywords: ['text to speech', 'tts online', 'hindi text to speech', 'likhe hue ko aawaz me sune'],
  },
  {
    slug: 'color-picker',
    category: 'image',
    en: {
      name: 'Color Picker & HEX/RGB',
      title: 'Color Picker & HEX to RGB / HSL Converter Online',
      description: 'Pick any color and instantly copy its HEX, RGB, and HSL values.',
      faqs: [['Which color formats are supported?', 'HEX, RGB, and HSL with one-click copy.']],
    },
    hi: {
      name: 'कलर पिकर और HEX/RGB',
      title: 'कलर पिकर और HEX से RGB / HSL कन्वर्टर',
      description: 'कोई भी रंग चुनें और उसके HEX, RGB और HSL कोड तुरंत कॉपी करें।',
      faqs: [['कौन से कलर फॉर्मेट सपोर्टेड हैं?', 'एक क्लिक में कॉपी के साथ HEX, RGB और HSL।']],
    },
    keywords: ['color picker', 'hex to rgb', 'rgb to hsl'],
  },
  {
    slug: 'qr-code-generator',
    category: 'utility',
    en: {
      name: 'QR Code Generator',
      title: 'Free QR Code Generator - Create Downloadable PNG QR Codes Online',
      description: 'Generate static, never-expiring QR codes for URLs, UPI links, and text with custom colors.',
      faqs: [['Do these QR codes expire?', 'No. They are static QR codes generated in your browser and never expire.']],
    },
    hi: {
      name: 'QR कोड जनरेटर',
      title: 'मुफ़्त QR कोड जनरेटर - लिंक, UPI और टेक्स्ट के लिए QR कोड बनाएं',
      description: 'URL, UPI लिंक और टेक्स्ट के लिए कस्टम रंगों के साथ कभी न एक्सपायर होने वाले QR कोड बनाएं।',
      faqs: [['क्या ये QR कोड एक्सपायर होते हैं?', 'नहीं। ये स्टैटिक QR कोड हैं जो कभी एक्सपायर नहीं होते।']],
    },
    keywords: ['qr code generator', 'free qr code', 'upi qr code generator', 'qr code kaise banaye'],
  },
  {
    slug: 'sign-pdf',
    category: 'pdf',
    en: {
      name: 'Sign PDF (e-Signature)',
      title: 'Sign PDF Online Free - Draw & Add Your Signature to Any PDF',
      description: 'Draw your signature with mouse or touch, place it on any PDF page, and download instantly.',
      faqs: [['Is my signed PDF uploaded to a server?', 'No. Signing happens 100% locally in your browser.']],
    },
    hi: {
      name: 'PDF साइन करें (e-Signature)',
      title: 'PDF ऑनलाइन साइन करें - किसी भी PDF पर अपना हस्ताक्षर जोड़ें',
      description: 'माउस या टच से अपना हस्ताक्षर बनाएं, किसी भी PDF पेज पर रखें और तुरंत डाउनलोड करें।',
      faqs: [['क्या मेरी साइन की हुई PDF सर्वर पर अपलोड होती है?', 'नहीं। हस्ताक्षर 100% आपके ब्राउज़र में ही होते हैं।']],
    },
    keywords: ['sign pdf', 'esign pdf', 'add signature to pdf', 'pdf par sign kaise kare'],
  },
  {
    slug: 'remove-background',
    category: 'image',
    en: {
      name: 'Transparent PNG Maker',
      title: 'Make PNG Transparent Online - Remove Image Background Free',
      description: 'Remove solid or colored backgrounds from any image and download a crisp transparent PNG.',
      faqs: [['How do I pick a different background color?', 'Click anywhere on the image preview or use the BG Color picker, then adjust Tolerance.']],
    },
    hi: {
      name: 'ट्रांसपेरेंट PNG मेकर',
      title: 'इमेज बैकग्राउंड रिमूवर - ट्रांसपेरेंट PNG ऑनलाइन बनाएं',
      description: 'किसी भी इमेज का बैकग्राउंड हटाएं और साफ ट्रांसपेरेंट PNG तुरंत डाउनलोड करें।',
      faqs: [['दूसरा बैकग्राउंड कलर कैसे चुनें?', 'इमेज प्रीव्यू पर कहीं भी क्लिक करें या BG Color पिकर से रंग चुनें और Tolerance सेट करें।']],
    },
    keywords: ['transparent png', 'remove background', 'png background remover', 'background kaise hataye'],
  },
  {
    slug: 'excel-editor',
    category: 'utility',
    en: {
      name: 'Excel & CSV Editor',
      title: 'Free Online Excel & CSV Editor - Edit, Clean, Sort & Export XLSX',
      description: 'Edit Excel (.xlsx) and CSV spreadsheets in your browser: remove duplicates, sort, find & replace, add totals, and export.',
      faqs: [['Are my Excel files uploaded to a server?', 'No. All spreadsheet editing, cleaning, and exporting runs 100% locally in your browser.']],
    },
    hi: {
      name: 'एक्सेल और CSV एडिटर',
      title: 'मुफ़्त ऑनलाइन एक्सेल और CSV एडिटर - एडिट, क्लीन और एक्सपोर्ट करें',
      description: 'अपने ब्राउज़र में Excel (.xlsx) और CSV फाइल एडिट करें: डुप्लिकेट हटाएं, सॉर्ट करें, फाइंड एंड रिप्लेस और टोटल जोड़ें।',
      faqs: [['क्या मेरी एक्सेल फाइल सर्वर पर अपलोड होती है?', 'नहीं। सभी एडिटिंग और एक्सपोर्ट 100% आपके ब्राउज़र में लोकल होते हैं।']],
    },
    keywords: ['excel editor online', 'csv editor', 'edit xlsx online free', 'excel online edit kaise kare'],
  },
  {
    slug: 'ocr-scanner',
    category: 'image',
    en: {
      name: 'Image to Text (OCR)',
      title: 'Image to Text Converter (OCR) - Extract English & Hindi Text Free',
      description: 'Extract editable English and Hindi text from screenshots, photos, and scanned documents in your browser.',
      faqs: [['Are my images uploaded to a server?', 'No. OCR runs 100% locally in your browser using Tesseract WebAssembly.']],
    },
    hi: {
      name: 'इमेज से टेक्स्ट (OCR)',
      title: 'इमेज से टेक्स्ट कन्वर्टर (OCR) - फोटो और स्क्रीनशॉट से टेक्स्ट निकालें',
      description: 'अपने ब्राउज़र में किसी भी फोटो, स्क्रीनशॉट या स्कैन किए गए दस्तावेज़ से अंग्रेजी और हिंदी टेक्स्ट निकालें।',
      faqs: [['क्या मेरी फोटो सर्वर पर अपलोड होती है?', 'नहीं। OCR 100% आपके ब्राउज़र में लोकल चलता है।']],
    },
    keywords: ['image to text', 'ocr online', 'hindi ocr', 'extract text from image', 'photo se text kaise nikale'],
  },
  {
    slug: 'drone-show',
    category: 'image',
    en: {
      name: 'Drone Show Image Maker',
      title: 'Drone Show Image to 3D Particles - Turn Any Photo into a Sky Light Show',
      description: 'Upload any image and watch thousands of glowing drone particles fly into formation across a full-screen night sky.',
      faqs: [['How does the Drone Show tool work?', 'It samples your image pixels in the browser and animates glowing particles into formation with mouse interaction and fullscreen mode.']],
    },
    hi: {
      name: 'ड्रोन शो इमेज मेकर',
      title: 'ड्रोन शो इमेज से 3D पार्टिकल - किसी भी फोटो को आसमान के ड्रोन शो में बदलें',
      description: 'कोई भी फोटो अपलोड करें और हजारों चमकते ड्रोन पार्टिकल्स को पूरी स्क्रीन पर उस फोटो का आकार बनाते देखें।',
      faqs: [['ड्रोन शो टूल कैसे काम करता है?', 'यह आपके ब्राउज़र में फोटो के पिक्सल पढ़कर चमकते ड्रोन पार्टिकल्स को एनिमेट करता है।']],
    },
    keywords: ['drone show image', 'image to particles', 'pixel particle art', 'photo to drone show'],
  },
];

export const getTool = (category, slug) => TOOLS.find((t) => t.category === category && t.slug === slug);
export const toolsByCategory = (c) => TOOLS.filter((t) => t.category === c);
