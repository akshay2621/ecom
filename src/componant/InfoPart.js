import React from 'react'
import { FaTruck } from "react-icons/fa6";
import { MdSecurity } from "react-icons/md";
import { GiReturnArrow } from "react-icons/gi";
import { Ri24HoursLine } from "react-icons/ri";
const InfoPart = () => {
  return (
    <div style={{backgroundColor:'#195c5b' , display:'flex' , justifyContent:'center'}}>
        {/* 1 */}
        <div style={{display:"flex" ,padding:'30px', marginRight:'50px'}}>
            <div style={{marginTop:'10px'}}>
                <FaTruck  style={{ width: '30px', height: '35px', color:'#cddadc ' , marginRight:'20px'}}/>
            </div>
            <div>
                <text style={{color:"#cddadc" , fontWeight:'600' , fontSize:'15px'}}>Fast Shipping</text><br></br>
                <text style={{color:"#cddadc" , margin:'30px 0',fontSize:'12px'}}>Optional secondary info block text</text>
            </div>
        </div>

        {/* 2 */}
        <div style={{display:"flex" ,padding:'30px', marginRight:'50px'}}>
            <div style={{marginTop:'10px'}}>
                <MdSecurity   style={{ width: '30px', height: '35px', color:'#cddadc ' , marginRight:'20px'}}/>
            </div>
            <div>
                <text style={{color:"#cddadc" , fontWeight:'600' , fontSize:'15px'}}>Secure Shopping</text><br></br>
                <text style={{color:"#cddadc" , margin:'30px 0',fontSize:'12px'}}>Optional secondary info block text</text>
            </div>
        </div>
        {/* 3 */}
        <div style={{display:"flex" ,padding:'30px', marginRight:'50px'}}>
            <div style={{marginTop:'10px'}}>
                <GiReturnArrow   style={{ width: '30px', height: '35px', color:'#cddadc ' , marginRight:'20px'}}/>
            </div>
            <div>
                <text style={{color:"#cddadc" , fontWeight:'600' , fontSize:'15px'}}>Easy Return</text><br></br>
                <text style={{color:"#cddadc" , margin:'30px 0',fontSize:'12px'}}>Optional secondary info block text</text>
            </div>
        </div>
        {/* 4 */}
        <div style={{display:"flex" ,padding:'30px', marginRight:'50px'}}>
            <div style={{marginTop:'10px'}}>
                <Ri24HoursLine   style={{ width: '30px', height: '35px', color:'#cddadc ' , marginRight:'20px'}}/>
            </div>
            <div>
                <text style={{color:"#cddadc" , fontWeight:'600' , fontSize:'15px'}}>24h Service</text><br></br>
                <text style={{color:"#cddadc" , margin:'30px 0',fontSize:'12px'}}>Optional secondary info block text</text>
            </div>
        </div>
    </div>
  )
}

export default InfoPart