import * as cheerio from 'cheerio';

const limpiar = (s: string) =>
  Number(s.replace(/[^\d,]/g, "").replace(",", ".")) || null;

async function cotizaciones() {
    const html = await (await fetch("https://dolarhoy.com")).text();
    const $ = cheerio.load(html);

    return $(".tile.is-child")
    .map((_, el) => ({
      nombre: $(el).find(".title").first().text().trim(),
      compra: limpiar($(el).find(".compra .val").first().text()),
      venta: limpiar($(el).find(".venta .val").first().text()),
    }))
    .get()
    .filter((x) => x.nombre && (x.compra || x.venta));
}

export default cotizaciones;