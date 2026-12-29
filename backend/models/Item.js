import mongoose from 'mongoose'
const field = maxlength => ({ type:String, required:true, trim:true, maxlength })
const schema = new mongoose.Schema({
  itemName: field(100),
  description: field(1000),
  reportType: {...field(10), enum:['Lost','Found']},
  category: {...field(30), enum:['Electronics','ID Card','Books','Bags','Accessories','Other']},
  location: field(150),
  reportDate: {type:Date, required:true},
  studentName: field(100),
  rollNumber: field(40),
  contactEmail: {...field(254), lowercase:true, match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/},
  status: {...field(10), enum:['Open','Claimed','Returned'], default:'Open'}
}, { timestamps:true, collection:'items' })
export default mongoose.model('Item',schema)
