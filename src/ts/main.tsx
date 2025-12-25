import { StrictMode, useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '../css/style.css'
import { FlexLayout } from '../component/FlexLayout.tsx'
import { Grafico } from '../component/Grafico.tsx'
import { FunzioneGoniometrica } from './matematica.tsx'

let t: number = 0;

function App() {
  //const [valore, setValore] = useState<{x: number, y: number}>({x: 10, y: 20});
  const [valSeno, setValSeno] = useState<{x: number, y: number}|undefined>(undefined);
  const [valCoseno, setValCoseno] = useState<{x: number, y: number}|undefined>(undefined);
  const [valTangente, setValTangente] = useState<{x: number, y: number}|undefined>(undefined);
  const [time, setTime] = useState(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      timeRef.current += 0.050;
      setTime(timeRef.current);
      setValSeno(FunzioneGoniometrica(Math.sin,timeRef.current,10.0,20.0,0,0));
      setValCoseno(FunzioneGoniometrica(Math.cos,timeRef.current,10.0,20.0,0,0));
      setValTangente(FunzioneGoniometrica(Math.tan,timeRef.current,10.0,20.0,0,0));      
      
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <FlexLayout
        width='80%'
        minHeight='400px'
        flexDirection='column'
        justifyContent='start'
        alignItems='center'
        gap='20px'
        flexWrap='wrap'
    >
    <h1>Benvenuto in React. Prova ad usare diversi dispositivi!</h1>
    <Grafico width='800px' height='400px' punto={valSeno!}></Grafico>
    <Grafico width='800px' height='400px' punto={valCoseno!}></Grafico>
    <Grafico width='800px' height='400px' punto={valTangente!}></Grafico>
    </FlexLayout>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
