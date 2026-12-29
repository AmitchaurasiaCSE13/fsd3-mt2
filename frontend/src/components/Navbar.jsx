import React from 'react'
export default function Navbar({route}){
 return <header><nav><a className="brand" href="#home"><img src="/mark.svg" alt=""/>Campus Lost &amp; Found</a>
 <a className={!route||route==='#home'?'active':''} href="#home">Dashboard</a>
 <a className={route==='#browse'?'active':''} href="#browse">Browse items</a>
 <a className="btn" href="#report">+ Report item</a></nav></header>
}
