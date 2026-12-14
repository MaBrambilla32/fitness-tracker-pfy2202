import { http, HttpResponse } from 'msw';
import { workouts, details } from '../data';
export const handlers = [
 http.get('/api/workouts',()=>HttpResponse.json(workouts)),
 http.post('/graphql',async ({request})=>{
  const body=await request.json();
  const id=String(body.variables?.id ?? '');
  if (!body.query?.includes('workout')) return HttpResponse.json({errors:[{message:'Consulta no válida'}]},{status:400});
  if (!details[id]) return HttpResponse.json({errors:[{message:'Entrenamiento no encontrado'}]},{status:404});
  return HttpResponse.json({data:{workout:{id,...details[id]}}});
 })
];