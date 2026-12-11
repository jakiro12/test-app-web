import '../App.css'
const TopNavBar=()=>{
    return(
        <section
            className='top-navbar-container'
        >
            <div
                style={{width:'fit-content',marginLeft:10,flexDirection:'row',display:'flex',justifyContent:'center',alignItems:'center',columnGap:3}}
            >
                <span
                    style={{width:25,height:25,backgroundColor:'#eeff00',borderRadius:20,display:'block'}}
                ></span>
                <span
                    style={{width:18,height:18,backgroundColor:'#eeff00',borderRadius:18,display:'block'}}
                ></span>
                 <span
                    style={{width:18,height:18,backgroundColor:'#eeff00',borderRadius:18,display:'block'}}
                ></span>
            </div>
            <div
                className='options-top'
            >   
            <span>
                    <img 
                    style={{width:20,height:20}}
                    src="eye.svg" alt="Home" />
            </span>
            <span>
                    <img
                    style={{width:20,height:20}}                
                    src="bell.svg" alt="User" />
            </span>
            <span>
                    <img
                    style={{width:20,height:20}}                
                    src="menu.svg" alt="User" />
            </span>
            </div>
        </section>
    )
}
export default TopNavBar