import { Hono } from 'hono';
import { Index, BlueHistorico, Cotizaciones, Feriados } from './routes/router.api';

export const app = new Hono()
    .route('/api', BlueHistorico)
    .route('/api', Cotizaciones)
    .route('/api', Feriados)
    .route('/api', Index)

app.onError((err, c) => {
    console.log(err);
    return c.json({ error: err.message }, 500)
})

export default app;