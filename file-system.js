// file-system.js
const fs = require('fs');

// إنشاء welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node');

// قراءة البيانات من hello.txt
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.log("خطأ في قراءة الملف:", err);
  } else {
    console.log("محتوى hello.txt:", data);
  }
});
