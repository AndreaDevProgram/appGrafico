function Seno(t: number, ampiezza:number, periodo: number, fase: number, traslazione: number):{x: number, y: number}{
    let punto: {x: number, y: number} = {x: 0, y: 0};
    punto.x = t;
    punto.y = ampiezza * Math.sin((2.0*Math.PI / periodo) * t + fase) + traslazione;
    return punto;
}

function FunzioneGoniometrica(funGoniometrica: (x:number) => number, t: number, ampiezza:number, periodo: number, fase: number, traslazione: number){
    let punto: {x: number, y: number} = {x: 0, y: 0};
    punto.x = t;
    punto.y = ampiezza * funGoniometrica(2.0 * Math.PI / periodo * t + fase) + traslazione;
    return punto;
}

export {Seno, FunzioneGoniometrica};