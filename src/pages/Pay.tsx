import '../App.css'

const PayScreen=()=>{

    return(
        <article className='screen-container'           
        >
            <div
                className='screen-box'
                style={{background:'#0c2d73'}}
            >
                <div
                    style={{width:'100%',height:'10%',display:'flex',justifyContent:'flex-start',alignItems:'center',columnGap:20,paddingLeft:20}}
                >
                    <button
                        style={{background:'none',border:'none',fontSize:24,color:'#ffffff'}}
                    >&#10094;</button>
                    <p
                        style={{fontSize:20,color:'#ffffff'}}
                    >Enviar dinero</p>
                </div>
                <div
                    style={{width:'90%',height:'90%',display:'flex',justifyContent:'center',alignItems:'center'}}
                >
                <article
                    className="pay-card"
>
                <div>
                    <section
                        className="data-status-pay"
                    >
                        <p>CUENTA EFECTIVA DIGITAL</p>
                        <p
                            style={{fontSize:14}}
                        >**** **** **** 7191</p>
                    </section>
                    <section
                    className="data-status-pay"
                    >
                        <p
                            style={{fontSize:15,fontWeight:'bold',color:'#c3c4c7'}}
                        >Saldo actual</p>
                        <p
                            style={{fontSize:24,fontWeight:'bold'}}
                        >$0.45</p>
                    </section>
                </div>
                <div
                    style={{width:'90%',height:20,fontWeight:'bold',color:'#c3c4c7',fontSize:14,textAlign:'center',marginBottom:35,borderBottom:'1px solid #c3c3c3'}}
                >Enviar dinero</div>
                <div
                    className="pay-data-input"
                >
                    <input type="text" name="" id=""
                        placeholder="CLABE, tarjeta o cuenta "
                    />
                    <div>
                        <aside>
                        <button>
                               <img 
                    style={{width:30,height:30}}
                    src="star.svg" alt="Home" />
                        </button>
                            <p
                            style={{textAlign:'center',width:'80%',flexWrap:'wrap',color:'#0c2d73'}}

                            >Cuentas registradas</p>
                        </aside>
                        <aside>
                        <button>
                            <img 
                    style={{width:30,height:30}}
                    src="phone.svg" alt="Home" />
                        </button>
                            <p
                            style={{textAlign:'center',width:'80%',flexWrap:'wrap',color:'#0c2d73'}}
                            
                            >Numero celular</p>
                        </aside>
                    </div>
                </div>
                <button>Continuar</button>
                </article>
                </div>
            </div>
        </article>
    )
}

export default PayScreen