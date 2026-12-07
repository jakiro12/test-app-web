import '../App.css'

const BottomNavBar=()=>{
    return(
        <section
            className='screen-bottom-nav'
        >
            <div>
                 <img 
                    style={{width:20,height:20}}
                    src="house.svg" alt="Home" />
                    <p>Inicio</p>
            </div>
            <div>
                 <img 
                    style={{width:20,height:20}}
                    src="oppo.svg" alt="Home" />
                    <p>Transferir</p>
            </div>
              <div>
                 <img 
                    style={{width:20,height:20}}
                    src="pay.svg" alt="Home" />
                    <p>Pagar</p>
            </div>
              <div>
                 <img 
                    style={{width:20,height:20}}
                    src="gift.svg" alt="Home" />
                    <p>Beneficios</p>
            </div>
              <div>
                 <img 
                    style={{width:20,height:20}}
                    src="more.svg" alt="Home" />
                    <p>Mas</p>
            </div>
        </section>
    )
}
export default BottomNavBar