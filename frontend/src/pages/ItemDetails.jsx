import React,{useEffect,useState} from 'react'
import ItemForm,{fields} from '../components/ItemForm'
import StatusBadge from '../components/StatusBadge'
import {get,update,remove} from '../services/item.service'
export default function ItemDetails({id}){
 const [item,set]=useState(),[edit,toggle]=useState(false)
 const [error,fail]=useState(''),[busy,lock]=useState(false)
 useEffect(()=>{get(id).then(set).catch(e=>fail(e.message))},[id])
 async function change(status){
  if(!status&&!confirm('Permanently delete this report?')) return
  lock(true);fail('')
  try{
    if(status) set(await update(id,{status}))
    else {await remove(id);location.hash='browse'}
  }catch(e){fail(e.message)}finally{lock(false)}
 }
 if(edit) return <><h1>Edit report</h1><ItemForm item={item} onDone={v=>{set(v);toggle(false)}}/></>
 return <><a href="#browse">← All reports</a>{error&&<p role="alert">{error}</p>}
 {item?<><h1>{item.itemName}</h1><section className="panel">
 <StatusBadge status={item.status}/>
 <dl className="grid">{fields.filter(([k])=>k!=='itemName').map(([k,label])=>
 <div key={k}><dt>{label}</dt><dd>{k==='reportDate'?item[k].slice(0,10):item[k]}</dd></div>)}</dl>
 <fieldset disabled={busy}>{['Open','Claimed','Returned'].filter(s=>s!==item.status).map(s=>
 <button key={s} onClick={()=>change(s)}>{s==='Open'?'Reopen':'Mark '+s.toLowerCase()}</button>)}
 <button className="light" onClick={()=>toggle(true)}>Edit</button>
 <button className="danger" onClick={()=>change()}>Delete</button></fieldset>
 </section></>:!error&&<p>Loading…</p>}</>
}
