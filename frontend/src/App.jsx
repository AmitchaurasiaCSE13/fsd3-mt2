import React,{useEffect,useState} from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import ReportItem from './pages/ReportItem'
import BrowseItems from './pages/BrowseItems'
import ItemDetails from './pages/ItemDetails'
export default function App(){
  const [route,set]=useState(location.hash)
  useEffect(()=>{
    const navigate=()=>{set(location.hash);window.scrollTo(0,0)}
    window.addEventListener('hashchange',navigate)
    return ()=>window.removeEventListener('hashchange',navigate)
  },[])
  return <><Navbar route={route}/><main key={route}>
    {route==='#report'?<ReportItem/>:route==='#browse'?<BrowseItems/>:route.startsWith('#item/')?<ItemDetails id={route.slice(6)}/>:<Dashboard/>}
    </main><footer>Amit Kumar Chaurasia · 2500320100173 · CSE 13</footer></>
}
