interface FlexLayoutProps {
    width: string;
    minHeight: string;
    flexDirection: string;
    justifyContent: string;
    alignItems: string;
    gap: string;
    flexWrap: string;
    children: React.ReactNode;
}

function FlexLayout(props: FlexLayoutProps){
    //Estraggo la proprietà children e il resto lo metto in cssStyle
    let {children, ...cssStyle} = props;
    //Cablate nel codice ci metto le proprietà che non devono essere sovrascritte
    const styleCssProps: React.CSSProperties = {
        display: 'flex',
        margin: '0 auto',
        borderColor: 'tomato',
        borderStyle: 'solid',
        borderWidth: '2px',
        borderRadius: '10px',
    };
    
    //Impacchetto tutte le proprietà di stile dentro a myStyle
    const myStyle = {...styleCssProps, ...cssStyle};

    return (<>
        <div style={myStyle as React.CSSProperties}>{children}</div>
    </>);
}

export {FlexLayout};