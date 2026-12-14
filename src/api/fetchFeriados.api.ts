import * as cheerio from 'cheerio';

const regex =
  /(\d{2}\s+(?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\s+\d{4})(.+?)(?=\d{2}\s+(?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\s+\d{4}|$)/g;

export default async function extraerFeriados() {
    const html = await (await fetch("https://www.bcra.gob.ar/consulta-feriados-bancarios/")).text();
    const $ = cheerio.load(html);
    
    const feriadosCrudo = await $("#tabla-rowcolspan-events tr").map((_, tr) => 
        $(tr).find("td").map((_, td) => $(td).text().trim()).get().join(" ")
    ).get().join(" ").replace(/\s+/g, " ");

    const feriadosLimpio = [...feriadosCrudo.matchAll(regex)].map(([, fecha, nombre]) => ({
        fecha: fecha?.trim(),
        nombre: nombre?.trim()
    }));
    
    return feriadosLimpio;
}