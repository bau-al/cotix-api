import { Hono } from 'hono';
import * as router from './routes/router.api';

export const app = new Hono()
    .route('/api', router.BlueHistorico)
    .route('/api', router.Cotizaciones)
    .route('/api', router.Feriados)
    .route('/', router.Index)
    .route('/', router.About)

app.onError((err, c) => {
    console.log(err);
    return c.json({ error: err.message }, 500)
})

export default app;