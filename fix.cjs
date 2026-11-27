const fs = require('fs');
let content = fs.readFileSync('src/context/LanguageContext.jsx', 'utf8');

// For English
content = content.replace(
  /getQuote: 'Get a Quote',/g,
  `getQuote: 'Get a Quote',
      govApproved: 'UP GOVT. APPROVED A-CLASS ELECTRICAL CONTRACTOR',
      callUs: 'Call: +91 88823 50019',`
);

// For Hindi
content = content.replace(
  /getQuote: 'कोट प्राप्त करें',/g,
  `getQuote: 'कोट प्राप्त करें',
      govApproved: 'उत्तर प्रदेश सरकार द्वारा मान्यता प्राप्त ए-श्रेणी विद्युत ठेकेदार',
      callUs: 'कॉल करें: +91 88823 50019',`
);

fs.writeFileSync('src/context/LanguageContext.jsx', content);
console.log('Updated LanguageContext.jsx');
