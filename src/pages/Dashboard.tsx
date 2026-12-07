import { useNavigate } from 'react-router-dom';
import '../App.css'
import BottomNavBar from '../components/BottomNavBar'
import TopNavBar from '../components/TopNavBar'



const DashboardScreen=()=>{
      const navigate = useNavigate();

    return(
        <article className='screen-container'           
        >
            <div
                className='screen-box'
            >
            <TopNavBar/>
            <main
                className='main-dashboard-data'
            >
                <p
                    className='name-user'
                >!Buenos dias, Angel¡</p>
                <div
                className='card-container'
                >
                    <section
                        className='card-design'
                         onClick={() => navigate("/pay")}
                    >
                        <div
                            className='card-design-header'
                        >
                            <div
                            >
                                <p
                                    style={{fontWeight:'bold',marginBottom:3}}
                                >Bancoppel</p>
                                <p
                                    style={{fontWeight:'bold'}}
                                
                                >CUENTA EFECTIVA DIGITAL</p>
                            </div> 
                             <img 
                    style={{width:20,height:20}}
                    src="lock.svg" alt="Home" />
                        </div>
                        <div
                            className='card-design-amount'
                        >
                                <p
                                    style={{fontWeight:'bolder'}}
                                >Saldo actual</p>
                                <p>$045</p>
                        </div>
                        <div
                            className='card-design-bottom'

                        >
                            <p>*7191</p>
                            <span
                                className='more-data'
                            >Mas Datos</span>
                        </div>
                    </section>
                    <section
                        className='botons-card'
                    >
                        <div
                        >
                            <button
                                className='botons-card-button'                            
                            >
                                 <img 
                    style={{width:20,height:20}}
                    src="dots.svg" alt="Home" />
                            </button>
                            <p>Transferir</p>
                        </div>
                        <div>
                            <button
                                className='botons-card-button'                            
                            
                            >
                                  <img 
                    style={{width:20,height:20}}
                    src="arrow-up.svg" alt="Home" />
                            </button>
                            <p>Pagar</p>
                        </div>
                        <div>
                            <button
                                className='botons-card-button'                            
                            
                            >
  <img 
                    style={{width:20,height:20}}
                    src="download.svg" alt="Home" />
                            </button>
                            <p>Retirar</p>
                        </div>
                        <div>
                            <button
                                className='botons-card-button'                            
                            
                            >
                                  <img 
                    style={{width:20,height:20}}
                    src="dots.svg" alt="Home" />
                            </button>
                            <p>Mas opciones</p>
                        </div>
                    </section>
                </div>
                <div
                    className='promo-card'
                >promo</div>
            </main>
            <BottomNavBar />
            </div>
        </article>
    )
}
export default DashboardScreen