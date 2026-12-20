interface dolarHist {
    x: String;
    y: number;
}

export default async function extraerDolar(tiempo: String): Promise<dolarHist[]> {
    let tiempoLimpio: RegExpMatchArray | null = tiempo.match(/[a-zA-Z]+|[0-9]+/g);
    let stringMedida = new String();
    
    try {
        if(tiempoLimpio != null) {
            switch (tiempoLimpio[1]) {
                case "Y":
                    stringMedida = "anios";
                    break;
                case "M":
                    stringMedida = "meses";
                    break;
                case "D":
                    stringMedida = "dias";
                    break;
                default:
                    break;
            }
        }
    } catch {
        throw new Error;
    }

    // Deja poner cualquier numero, pero el máximo al que llega es 2011, solucionar luego

    let reqparam = `${stringMedida}_${tiempoLimpio![0]}`;
    const response = await fetch(`https://dolarhoy.com/historico-dolar-blue/${reqparam}`);
    const rawText = await response.text();
    const data: dolarHist[] = JSON.parse(rawText) as dolarHist[];
    return data;
}