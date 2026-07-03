import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import slid from '../image/1 (3).webp'
import { FaColonSign } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

// import ExampleCarouselImage from 'components/ExampleCarouselImage';
const Slider = () => {
    return (
        <div>
            <Carousel data-bs-theme="dark" className='slid-1'>
                <div style={{ display: 'flex' }} className='sliderpage'>
                    <div className='slidertext'>
                        <Carousel.Caption>
                            <hr style={{ width: '50px', height: "5px", background: '#195c5b' }}></hr>
                            <h1 style={{ fontSize: '70px', fontFamily: 'Jost ', color: '#212020', fontWeight: '900px' }}>New Collections</h1><br></br>
                            <text style={{ color: '#195c5b', fontSize: '20px' }}>Starting at 5$</text>
                            <div>
                                <Link to='/shop'>
                                    <button className='btn1'>Shopnow</button>
                                </Link>
                                <Link to='/learn' ><button className='btn2'>Leaarn more</button></Link>
                            </div>
                        </Carousel.Caption>
                    </div>
                    <div className='imgpartslider'>
                        <Carousel.Item>
                            <img
                                className="d-block w-100"
                                src={slid}
                            // alt="First slide"
                            />
                        </Carousel.Item>
                    </div>


                </div>

            </Carousel>
        </div>
    )
}

export default Slider