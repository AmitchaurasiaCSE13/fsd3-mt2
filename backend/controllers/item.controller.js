import Item from '../models/Item.js'
const allowed = ['itemName','description','reportType','category','location','reportDate','studentName','rollNumber','contactEmail','status']
function valid(body) {
  if (!body || !Object.keys(body).length || Object.keys(body).some(k=>!allowed.includes(k) || typeof body[k]!=='string')) return false
  const d=body.reportDate
  return d===undefined || (/^\d{4}-\d\d-\d\d$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0,10)===d)
}
function respond(res,item) {
  return item ? res.json(item) : res.status(404).json({error:'Report not found.'})
}
export async function create(req,res) {
  if(!valid(req.body)) return res.status(400).json({error:'Check fields and date format (YYYY-MM-DD).'})
  res.status(201).json(await Item.create({...req.body,status:'Open'}))
}
export async function list(req,res) {
  res.json(await Item.find().sort({createdAt:-1}))
}
export async function show(req,res) {
  respond(res,await Item.findById(req.params.id))
}
export async function update(req,res) {
  if(!valid(req.body)) return res.status(400).json({error:'Invalid fields or date.'})
  respond(res,await Item.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true,runValidators:true}))
}
export async function remove(req,res) {
  respond(res,await Item.findByIdAndDelete(req.params.id))
}
