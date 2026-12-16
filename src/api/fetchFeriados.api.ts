import * as cheerio from 'cheerio';
import * as fs from "fs/promises";

const regex =
    /(\d{2}\s+(?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\s+\d{4})(.+?)(?=\d{2}\s+(?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\s+\d{4}|$)/g;

export default async function extraerFeriados() {
    try {
        const contenido = await fs.readFile("./data/feriados.json", "utf-8");
        return JSON.parse(contenido);
    } catch (err: unknown) {
        console.error(err);
    }
    const html = await (await fetch("https://www.bcra.gob.ar/consulta-feriados-bancarios/")).text();
    const $ = cheerio.load(html);

    const feriadosCrudo = await $("#tabla-rowcolspan-events tr").map((_, tr) =>
        $(tr).find("td").map((_, td) => $(td).text().trim()).get().join(" ")
    ).get().join(" ").replace(/\s+/g, " ");

    const feriadosLimpio = [...feriadosCrudo.matchAll(regex)].map(([, fecha, nombre]) => ({
        fecha: fecha?.trim(),
        nombre: nombre?.trim()
    }));

    await fs.writeFile('./data/feriados.json', JSON.stringify(feriadosLimpio, null, 2));

    return feriadosLimpio;
}