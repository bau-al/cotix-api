import * as cheerio from 'cheerio';

const limpiarDH = (s: string) =>
    Number(s.replace(/[^\d,]/g, "").replace(",", ".")) || null;

async function cotizaciones() {
    try {
        let response = await fetch("https://dolarhoy.com");
        if (await !response.ok) { throw new Error("Proveedor #1 no funciona") }
        const html = await (response).text();
        const $ = cheerio.load(html);


        return $(".tile.is-child").map((_, el) => ({
            nombre: $(el).find(".title").first().text().trim().replace(" Conseguilo en:", ""),
            compra: limpiarDH($(el).find(".compra .val").first().text()),
            venta: limpiarDH($(el).find(".venta .val").first().text()),
        }))
            .get()
            .filter((x) => x.nombre && (x.compra || x.venta))

    } catch (error) {

        let response = await fetch("https://www.lanacion.com.ar/dolar-hoy/");
        if (await !response.ok) { throw new Error("Proveedor #2 no funciona") }
        const html = await (response).text();
        const $ = cheerio.load(html);

        let data = $(".dolar-subgroup")
            .toArray()
            .flatMap((el) => $(el).find("li").map((_, li) => {
                let texto = $(li).find(".com-text.--sixxs").first().text().replace("Compra$", "");
                let [compra, venta] = texto.split("Venta$");

                return {
                    nombre: $(li).find(".com-link.link-container-currency-data").first().text() || "Dolar Mayorista",
                    compra: parseFloat(compra ?? "") || "no data",
                    venta: parseFloat(venta ?? "") || "no data",
                };
            })
            .get()
            );

        return data;
    }
}

export default cotizaciones;