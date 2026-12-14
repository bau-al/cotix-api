import { Hono } from 'hono';
import { Index, BlueHistorico, Cotizaciones, Feriados } from './routes/router';

export const app = new Hono()
    .route('/', BlueHistorico)
    .route('/', Cotizaciones)
    .route('/', Feriados)
    .route('/', Index)

app.onError((err, c) => {
    console.log(err);
    return c.json({ error: err.message }, 500)
})

export default app;