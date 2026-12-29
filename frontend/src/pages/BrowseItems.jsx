import React,{useEffect,useState} from 'react'
import ItemList from '../components/ItemList'
import {categories} from '../components/ItemForm'
import {list} from '../services/item.service'
export default function BrowseItems(){
 const [items,set]=useState(),[error,fail]=useState('')
 const [query,search]=useState(''),[type,choose]=useState(''),[cat,filter]=useState('')
 useEffect(()=>{list().then(set).catch(e=>fail(e.message))},[])
 const results=items?.filter(i=>i.itemName.toLowerCase().includes(query.trim().toLowerCase())
   &&(!type||type===i.reportType)&&(!cat||cat===i.category))
 return <><h1>Browse items</h1>
 <div className="filters"><input aria-label="Search by item name" placeholder="Search by item name" type="search" onChange={e=>search(e.target.value)}/>
 <select aria-label="Report type" onChange={e=>choose(e.target.value)}><option value="">All types</option><option>Lost</option><option>Found</option></select>
 <select aria-label="Category" onChange={e=>filter(e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
 {error?<p role="alert">{error}</p>:results?<><p>{results.length} results</p><ItemList items={results}/></>:<p>Loading…</p>}</>
}
