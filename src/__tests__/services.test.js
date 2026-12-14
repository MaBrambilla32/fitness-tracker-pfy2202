import {getWorkouts,getWorkoutDetail} from '../services/workoutService';
import {http,HttpResponse} from 'msw';import {server} from '../mocks/server';
test('REST devuelve rutinas',async()=>{expect(await getWorkouts()).toHaveLength(4);});
test('GraphQL devuelve ejercicios',async()=>{expect((await getWorkoutDetail('3')).exercises).toHaveLength(2);});
test('GraphQL rechaza identificador inexistente',async()=>{await expect(getWorkoutDetail('999')).rejects.toThrow('Entrenamiento no encontrado');});
test('GraphQL maneja errores HTTP sin cuerpo de errores',async()=>{server.use(http.post('/graphql',()=>HttpResponse.json({data:null},{status:503})));await expect(getWorkoutDetail('1')).rejects.toThrow('Error al cargar detalles');});
