import { useNavigate } from "react-router-dom";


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
                    cardd</div>
            </div>
        </article>
    )
}

export default PayScreen