import { useState, useRef, useEffect } from "react";
import {Chart, registerables, type ChartConfiguration, type ChartData, type ChartDataset} from 'chart.js';
import '../css/style.css'

Chart.register(...registerables);

interface GraficoProps{
    width: string;
    height: string;
    punto: {x: number, y: number} | undefined;
}

function Grafico(props: GraficoProps){

    console.log("Grafico renderizzato con il punto:", props.punto);
    const [valori, setValori] = useState<{x: number, y: number}[]>(props.punto ? [props.punto] : []);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const chartRef = useRef<Chart>(null);

    useEffect(()=>{
        if(!canvasRef.current)return ;

        let dataset: ChartDataset[] = [{
            type: 'scatter',
            label: 'Punti',
            data: valori,
            pointBackgroundColor: 'rgba(95, 255, 242, 1)',
            pointRadius: 5,
            animation: false,
            borderColor: 'transparent'
        }];

        const arrayDatasets: ChartData = {datasets: dataset};

        const config : ChartConfiguration = {
            type: 'scatter',
            data: arrayDatasets,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales:{
                    x:{
                        type: 'linear',
                        position: 'bottom',
                        title:{
                            color: 'white',
                            display: true,
                            text: 'Asse X'
                        },
                        ticks:{
                            color: 'white',
                            callback: function(value) {
                                return typeof value === 'number' ? value.toFixed(1) : value;
                            }
                        },
                        grid:{
                            color: 'white',
                        },
                        min: 0,
                        max: 25
                    },
                    y:{
                        type:'linear',
                        position: 'left',
                        title:{
                            display:true,
                            text: 'Asse Y',
                            color: 'white'
                        },
                        ticks:{
                            color: 'white'
                        },
                        grid:{
                            color: 'white'
                        },
                        min:-20,
                        max:20
                    }
                }
            }
        };

        chartRef.current = new Chart(canvasRef.current, config);
        return ()=>{
            if(chartRef.current){
                chartRef.current.destroy();
            }
        };

    },[]);


    const firstRender = useRef(true);
    useEffect(()=>{
        //evita di aggiungere un punto al primo render dato che viene già fatto nello stato
        if(firstRender.current){
            firstRender.current = false;
            return;
        }

        if (props.punto) {
            setValori(prev => [...prev, props.punto!]);
        }
    },[props.punto]);

    useEffect(() => {
        if(chartRef.current){            
            if(valori.length > 500){
                valori.shift();
                chartRef.current.config.options!.scales!.x!.min = valori[0].x;
                chartRef.current.config.options!.scales!.x!.max = valori[valori.length-1].x;
            }
            chartRef.current.data.datasets[0].data = valori;
            chartRef.current.update();
        }
    }, [valori]);

    let styleCssDivBtn: React.CSSProperties = {
        display:'flex',
        flexDirection:'row',
        justifyContent:'start',
        flexWrap:'wrap',
        gap:'15px',
        marginTop:'10px',
        backgroundColor:'rgb(40,40,40)'
    };

    return (<>
        <div style={{width: props.width, height: props.height, display: 'flex', flexDirection: 'column'}} className="gfx-mobile gfx-monitor-pc">
            <div style={{flexGrow: 1, minHeight: 0, position: 'relative'}}>
                <canvas ref={canvasRef}></canvas>
            </div>
            <div style={styleCssDivBtn as React.CSSProperties}>
                <button>Start</button>
                <button>Stop</button>
            </div>
        </div>
    </>);
}

export {Grafico};