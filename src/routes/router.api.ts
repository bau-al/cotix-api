import { Hono } from 'hono';
import { html } from 'hono/html';
import extraerDolar from '../api/fetchHistorico.api';
import Medidas from '../api/fetchHistorico.api';
import cotizaciones from '../api/fetchCotizacion.api';
import extraerFeriados from '../api/fetchFeriados.api';

export const Index = new Hono()
    .get('/', async (c) => {
        return c.html(html`
            <h1>Índice</h1><br/>
            <a href="/api/blue-historico">Blue histórico</a><br/>
            <a href="/api/feriados">Feriados</a><br/>
            <a href="/api/cotizaciones">Cotizaciones</a><br/>`)
    })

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