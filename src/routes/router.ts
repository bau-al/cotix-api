import { Hono } from 'hono';
import extraerDolar5Y from '../api/fetchHistorico.api';
import cotizaciones from '../api/fetchCotizacion.api';
import extraerFeriados from '../api/fetchFeriados.api';

export const Index = new Hono()
    .get('/', async (c) => {
        return c.text('Indíce\nRutas disponibles:\n/cotizaciones\n/blue-historico')
    })

export const BlueHistorico = new Hono()
    .get('/blue-historico', async (c) => {
        let data = await extraerDolar5Y();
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