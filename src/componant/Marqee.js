import React from 'react'
import { GoDotFill } from "react-icons/go";
const Marqee = () => {
    return (
        <div style={{backgroundColor:'#195c5b'}}>
            <marquee direction="left" onmouseover="this.stop();" onmouseout="this.start();" scrollamount="5">
                <div style={{backgroundColor:'#195c5b'}}>
                    <text style={{color:'white'}}><GoDotFill style={{alignContent:'center'}} />FREE SHIPPING &nbsp;&nbsp;&nbsp;<GoDotFill />Order On Above $200&nbsp;&nbsp;&nbsp; <GoDotFill />FREE SHIPPING&nbsp;&nbsp;&nbsp;<GoDotFill />Order On Above $200&nbsp;&nbsp;&nbsp;<GoDotFill />FREE SHIPPING&nbsp;&nbsp;&nbsp;<GoDotFill /><GoDotFill />FREE SHIPPING &nbsp;&nbsp;&nbsp;<GoDotFill />Order On Above $200&nbsp;&nbsp;&nbsp; <GoDotFill />FREE SHIPPING&nbsp;&nbsp;&nbsp;<GoDotFill />Order On Above $200&nbsp;&nbsp;&nbsp;<GoDotFill />FREE SHIPPING&nbsp;&nbsp;&nbsp;<GoDotFill /></text>
                </div> 
            </marquee>
        </div>
    )
}

export default Marqee