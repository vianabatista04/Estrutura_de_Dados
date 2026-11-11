import { IndexQueue } from "../estruturas/IndexQueue";
import { ShiftQueue } from "../estruturas/ShiftQueue";

function comparacaoFilas(tamanho:number){
    console.log(`Testando com ${tamanho.toLocaleString()} elementos`);
    const shiftQueue = new ShiftQueue<number>();
    for (let i = 0; i<tamanho; i++) shiftQueue.enqueue(i);
    
    const inicioShift=performance.now();
    while (!shiftQueue.isEmpty()){
        shiftQueue.dequeue();
    }
    
    const tempoShift=performance.now() - inicioShift;
    console.log(`ShiftQueue (O(n)): ${tempoShift.toFixed(2)} ms`);

    const indexQueue = new IndexQueue<number>();
    for (let i = 0; i<tamanho; i++) indexQueue.enqueue(i);
    
    const inicioIndex=performance.now();
    while (!indexQueue.isEmpty()){
        indexQueue.dequeue();
    }
    const tempoIndex=performance.now()-inicioIndex;
    
    console.log(`IndexQueue (O(1)): ${tempoIndex.toFixed(2)} ms`);
}

comparacaoFilas(10);
comparacaoFilas(100);
comparacaoFilas(10000);