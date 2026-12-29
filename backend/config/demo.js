import {spawn} from 'node:child_process'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'

// Disposable local MongoDB for the free demo. Atlas overrides this mode.
export async function startDemo(){
  const db=spawn('mongod',['--bind_ip','127.0.0.1','--dbpath',mkdtempSync(join(tmpdir(),'portal-')),
    '--wiredTigerCacheSizeGB','0.25','--quiet','--logpath','/tmp/portal-mongo.log'],{stdio:'inherit'})
  await once(db,'spawn')
  db.on('exit',code=>process.exit(code||0))
  process.on('SIGTERM',()=>db.kill('SIGTERM'))
}
