import express from 'express'
import {fileURLToPath} from 'node:url'
import connect from './config/db.js'
import items from './routes/item.routes.js'
import dashboard from './routes/dashboard.routes.js'
const app=express()
app.use(express.json({limit:'32kb'}))
app.use('/api/items',items)
app.use('/api/dashboard',dashboard)
app.use('/api',(_,res)=>res.status(404).json({error:'Unknown endpoint.'}))
app.use(express.static(fileURLToPath(new URL('../frontend/dist/',import.meta.url))))
app.use((err,req,res,next)=>{
  if(err.name==='ValidationError') return res.status(400).json({error:Object.keys(err.errors).join(', ')+' invalid or missing.'})
  if(err.name==='CastError'||err.status===400) return res.status(400).json({error:'Invalid ID or JSON.'})
  res.status(err.status===413?413:500).json({error:'Request failed. Check the server.'})
})
try {
  if(process.env.DEMO_MONGO==='1' && !process.env.MONGODB_URI){
    const { startDemo }=await import('./config/demo.js')
    await startDemo()
  }
  await connect()
  const port=process.env.PORT||5000
  app.listen(port,()=>console.log('Campus portal running on port '+port))
} catch {
  console.error('MongoDB connection failed. Check MONGODB_URI and database access.')
  process.exit(1)
}

