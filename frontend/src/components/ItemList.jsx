import React from 'react'
import StatusBadge from './StatusBadge'
export default function ItemList({items}){
 if(!items.length) return <p className="panel">No reports here yet. Try another search or <a href="#report">report an item</a>.</p>
 return <div className="list">{items.map(i=><a className="row" key={i._id} href={'#item/'+i._id}>
 <strong className={i.reportType}>{i.reportType}</strong><div><b>{i.itemName}</b><small>{i.category} · {i.location}</small></div>
 <time>{i.reportDate.slice(0,10)}</time><StatusBadge status={i.status}/><span>↗</span></a>)}</div>
}
