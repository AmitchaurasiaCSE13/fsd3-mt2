import React,{useState,useEffect} from 'react'
import {dashboard} from '../services/dashboard.service'
import {list} from '../services/item.service'
import ItemList from '../components/ItemList'
export default function Dashboard(){
 const [data,set]=useState(),[error,fail]=useState('')
 useEffect(()=>{Promise.all([dashboard(),list()]).then(set).catch(e=>fail(e.message))},[])
 return <><section className="hero"><small>ABES ENGINEERING COLLEGE</small><h1>Lost something?</h1>
 <p>Check recent reports or let campus know what you found.</p><a className="btn" href="#browse">Browse items →</a></section>
 {error?<p role="alert">{error}</p>:!data?<p>Loading reports…</p>:<>
 <div className="stats">{['total','lost','found','open','returned'].map(k=><div key={k}>{k==='total'?'Total reports':k}<b>{data[0][k]}</b></div>)}</div>
 <h2>Recent reports</h2><ItemList items={data[1].slice(0,5)}/></>}</>
}
