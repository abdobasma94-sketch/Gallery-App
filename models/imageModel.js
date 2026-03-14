const mongoose = require("mongoose");
//شكل البيانات اللى هيتخزن فى قاعدة البيانات
const imageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  }

}, { timestamps: true });
// تصدير الموديل
module.exports = mongoose.model("Image", imageSchema);