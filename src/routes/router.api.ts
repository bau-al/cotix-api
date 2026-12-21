import { Hono } from 'hono';
import extraerDolar from '../api/fetchHistorico.api';
import cotizaciones from '../api/fetchCotizacion.api';
import extraerFeriados from '../api/fetchFeriados.api';
import { serveStatic } from '@hono/bun';

export const Index = new Hono()
    .use('/', serveStatic({ root: "./frontend/global" }))
    .get('/', serveStatic({ path: "./src/frontend/index.html" }))

export const About = new Hono()
    .use('/about', serveStatic({ root: "./frontend/global" }))
    .get('/about', serveStatic({ path: "./src/frontend/about.html" }))

export const BlueHistorico = new Hono()
    .get('/blue-historico/:medida', async (c) => {
        const medida = c.req.param('medida');
        let data = await extraerDolar(medida);
        return c.json(data);
    })

export const Cotizaciones = new Hono()
    .get('/cotizaciones', async (c) => {
        let data = await cotizaciones();
        return c.json(data);
    })

export const Feriados = new Hono()
    .get('/feriados', async (c) => {
        let data = await extraerFeriados();
        return c.json(data);
    })