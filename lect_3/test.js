// वेरिएबल और कांस्टेंट डिक्लेयर करना
const accountId = 144553;
let accountEmail = "hitesh@google.com";
var accountPassword = "12345";
accountCity = "Jaipur";
let accountState; // बिना वैल्यू के डिक्लेयर करना (undefined)

// accountId = 2; // यह एरर देगा क्योंकि 'const' को बदला नहीं जा सकता

// वैल्यूज को अपडेट करना
accountEmail = "hc@hc.com";
accountPassword = "212121";
accountCity = "Bengaluru";

/*
prefer not to use var
because of issue in block scope and functional scope
*/

// आउटपुट दिखाने के लिए टेबल का उपयोग
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);