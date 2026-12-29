// Run with node check.mjs from the project root.
import {existsSync, readFileSync} from 'node:fs'
const expected = [
 'README.md','backend/.gitignore','backend/server.js','backend/config/db.js','backend/models/Item.js',
 ...['frontend','backend'].flatMap(d=>[d+'/.env.example',d+'/package.json']),
 ...['item','dashboard'].flatMap(n=>['backend/routes/'+n+'.routes.js','backend/controllers/'+n+'.controller.js','frontend/src/services/'+n+'.service.js']),
 'frontend/public','frontend/vite.config.js','frontend/index.html','frontend/src/App.jsx','frontend/src/index.css','frontend/src/main.jsx',
 ...['Navbar','ItemForm','ItemList','StatusBadge'].map(n=>'frontend/src/components/'+n+'.jsx'),
 ...['Dashboard','ReportItem','BrowseItems','ItemDetails'].map(n=>'frontend/src/pages/'+n+'.jsx')
]
const missing = expected.filter(f=>!existsSync(f) || (f!=='frontend/public' && !readFileSync(f,'utf8').trim()))
console.log('Required paths present:',expected.length-missing.length,'/',expected.length)
for(const file of missing) console.log('Missing or empty:',file)
if(missing.length) process.exitCode=1
console.log('This checks file presence only. Test the API, database and browser separately.')
