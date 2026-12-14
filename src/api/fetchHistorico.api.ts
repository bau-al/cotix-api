interface dolarHist {
    x: String;
    y: number;
}

export default async function extraerDolar5Y(): Promise<dolarHist[]> {
    const request = await fetch("https://dolarhoy.com/historico-dolar-blue/anios_5");

    const data: dolarHist[] = (await request.json()) as dolarHist[];
    return data;
}