import { useNavigate } from "react-router-dom";
import '../App.css'

const PayScreen=()=>{
      const navigate = useNavigate();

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
                    <section>
                        <p>CUENTA EFECTIVA DIGITAL</p>
                        <p>**** **** **** 7191</p>
                    </section>
                    <section>
                        <p>SALDO ACTUAL</p>
                        <p>$0.45</p>
                    </section>
                </div>
                <div>Enviar dinero</div>
                <div>
                    <input type="text" name="" id=""
                        placeholder="CLABE, tarjeta o cuenta "
                    />
                    <div>
                        <button>E</button>
                        <button>T</button>
                    </div>
                </div>
                <div>Continuar</div>
                </article>
                </div>
            </div>
        </article>
    )
}

export default PayScreen