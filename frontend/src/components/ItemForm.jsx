import React,{useState} from 'react'
import {create,update} from '../services/item.service'
export const categories=['Electronics','ID Card','Books','Bags','Accessories','Other']
export const fields=[
 ['reportType','Report type',['Lost','Found']],['category','Category',categories],
 ['itemName','Item name','text',100],['location','Location','text',150],
 ['description','Description','textarea',1000],['reportDate','Report date','date'],
 ['studentName','Student name','text',100],['rollNumber','Roll number','text',40],
 ['contactEmail','Contact email','email',254]
]
export default function ItemForm({item={},onDone}){
 const [busy,setBusy]=useState(false),[error,fail]=useState('')
 async function save(e){
   e.preventDefault()
   const data=Object.fromEntries(new FormData(e.currentTarget))
   setBusy(true)
   try{
     if(item._id) onDone(await update(item._id,data))
     else location.hash='item/'+(await create(data))._id
   }catch(e){fail(e.message);setBusy(false)}
 }
 return <form className="panel grid" onSubmit={save}>
 {fields.map(([key,label,type,max])=>{
   const props={name:key,required:true,defaultValue:type==='date'?item[key]?.slice(0,10):item[key],maxLength:max}
   return <label key={key} className={type==='textarea'?'wide':''}>{label}
    {Array.isArray(type)?<select {...props}><option value="">Select…</option>{type.map(x=><option key={x}>{x}</option>)}</select>
      :type==='textarea'?<textarea {...props} rows="3"/>:<input {...props} type={type}/>}
   </label>
 })}
 {error&&<p role="alert">{error}</p>}
 <div className="wide"><button disabled={busy}>{busy?'Saving…':item._id?'Save changes':'Submit report'}</button>
 {item._id&&<button type="button" disabled={busy} className="light" onClick={()=>onDone(item)}>Cancel</button>}</div>
 </form>
}
