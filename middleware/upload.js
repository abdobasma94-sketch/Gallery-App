
// استدعاء ال ميلتر
const multer = require("multer");
const path = require('path');
// storage configuration
const storage = multer.diskStorage({
// تحديد مكان حفظ الصورة
  destination: function (req, file, cb) {
    //يعنى احفظ الصورة فى فولدر upload
    cb(null, "uploads/");
  },
// اسم الصورة
  filename: function (req, file, cb) {
const ext = path.extname(file.originalname); // الامتداد
    const name = Date.now() + ext;
    cb(null, name);  }

});

const upload = multer({
     storage,
     });

module.exports = upload;