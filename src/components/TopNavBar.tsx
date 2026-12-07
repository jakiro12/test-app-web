import '../App.css'
const TopNavBar=()=>{
    return(
        <section
            className='top-navbar-container'
        >
            <span>L</span>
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