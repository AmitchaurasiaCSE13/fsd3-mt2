export async function request(path,method='GET',data) {
  const response=await fetch((import.meta.env.VITE_API_URL||'/api')+path,{
    method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)
  })
  const result=await response.json().catch(()=>null)
  if(!response.ok || !result) throw Error(result?.error || 'Cannot reach the API. Check Express and MongoDB.')
  return result
}
export const list=()=>request('/items')
export const get=id=>request('/items/'+id)
export const create=data=>request('/items','POST',data)
export const update=(id,data)=>request('/items/'+id,'PUT',data)
export const remove=id=>request('/items/'+id,'DELETE')
