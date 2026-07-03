import React from 'react';

// 1. Swiper React components ko import karein
import { Swiper, SwiperSlide } from 'swiper/react';

import first from '../image/modern-armchair.webp'
import second from '../image/coffee-table-01.webp'
import third from '../image/bathroom (3).webp'
import four from '../image/dining-room (3).webp'
import five from '../image/living-room (3).webp'
// 2. Swiper ki zaroori CSS styles ko import karein
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// 3. Modules ko import karein (Navigation aur Pagination ke liye)
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

const MySlider = () => {
    return (
        <div style={{ width: '80%', margin: '50px auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '10px', fontFamily: 'Jost (woff2)', fontSize: '40px' }}>New Arrivals</h2>
            <p style={{ textAlign: 'center', color: '#afb1b2', marginBottom: '10px' }}>Just added, shop our latest products before they're gone.</p>

            <Swiper
                // Modules ko yahan register karein
                modules={[Navigation, Pagination, Autoplay]}

                // Slider ki settings/props
                spaceBetween={30}         // Slides ke beech ka gap (pixels me)
                slidesPerView={4}         // Ek baar me kitni slide dikhegi
                navigation={true}          // Next/Prev buttons dikhane ke liye
                // pagination={{ clickable: true }} // Niche dots (bullets) dikhane ke liye
                autoplay={{ delay: 2500, disableOnInteraction: false }} // Auto chalne ke liye
                style={{
                    '--swiper-navigation-color': '#fff', // Arrows ka color change karne ke liye
                    '--swiper-pagination-color': '#fff', // Dots ka color change karne ke liye
                }}
            >
                {/* Slide 1 */}
                <SwiperSlide>
                    <div style={{ ...slideStyle, backgroundColor: '#f5f5f5', width: "330px", height: '400px', padding: '20px' }}>
                        <img src={first} style={{ width: "330px", height: '400px'}}></img>
                    </div>
                    <div className='sldet' style={{ display: 'flex'}}>
                        <div>
                            <text style={{ marginTop: '50px', fontSize: "18px", fontWeight: "600", color: '#195c5b' }}>Morden Chair</text>
                            <hr style={{ width: '110px' }}></hr>
                            <p style={{ color: '#6F7278', fontWeight: "600" }}>250$</p>
                        </div>

                        <div className='btnadd'>
                            <button>Add to Cart</button>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                    <div style={{ ...slideStyle, backgroundColor: '#f5f5f5', width: "330px", height: '400px', padding: '20px' }}>
                        <img src={second} style={{ width: "330px", height: '400px'}}></img>
                    </div>
                    <div className='sldet' style={{ display: 'flex'}}>
                        <div>
                            <text style={{ marginTop: '50px', fontSize: "18px", fontWeight: "600", color: '#195c5b' }}>Coffee Table</text>
                            <hr style={{ width: '110px' }}></hr>
                            <p style={{ color: '#6F7278', fontWeight: "600" }}>350$</p>
                        </div>

                        <div className='btnadd'>
                            <button>Add to Cart</button>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                   <div style={{ ...slideStyle, backgroundColor: '#f5f5f5', width: "330px", height: '400px', padding: '20px' }}>
                        <img src={third}  style={{ width: "330px", height: '400px'}}></img>
                    </div>
                    <div className='sldet' style={{ display: 'flex'}}>
                        <div>
                            <text style={{ marginTop: '50px', fontSize: "18px", fontWeight: "600", color: '#195c5b' }}>Bathroom</text>
                            <hr style={{ width: '110px' }}></hr>
                            <p style={{ color: '#6F7278', fontWeight: "600" }}>499$</p>
                        </div>

                        <div className='btnadd'>
                            <button>Add to Cart</button>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 4 */}
                <SwiperSlide>
                    <div style={{ ...slideStyle, backgroundColor: '#f5f5f5', width: "330px", height: '400px', padding: '20px' }}>
                        <img src={four} style={{ width: "330px", height: '400px'}}></img>
                    </div>
                    <div className='sldet' style={{ display: 'flex'}}>
                        <div>
                            <text style={{ marginTop: '50px', fontSize: "18px", fontWeight: "600", color: '#195c5b' }}>Dining Chair</text>
                            <hr style={{ width: '110px' }}></hr>
                            <p style={{ color: '#6F7278', fontWeight: "600" }}>550$</p>
                        </div>

                        <div className='btnadd'>
                            <button>Add to Cart</button>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Slide 5 */}
                <SwiperSlide>
                   <div style={{ ...slideStyle, backgroundColor: '#f5f5f5', width: "330px", height: '400px', padding: '20px' }}>
                        <img src={five} style={{ width: "330px", height: '400px'}}></img>
                    </div>
                    <div className='sldet' style={{ display: 'flex'}}>
                        <div>
                            <text style={{ marginTop: '50px', fontSize: "18px", fontWeight: "600", color: '#195c5b' }}>Living Sofa</text>
                            <hr style={{ width: '110px' }}></hr>
                            <p style={{ color: '#6F7278', fontWeight: "600" }}>650$</p>
                        </div>

                        <div className='btnadd'>
                            <button>Add to Cart</button>
                        </div>
                    </div>
                </SwiperSlide>

                 {/* Slide 6 */}
                <SwiperSlide>
                   <div style={{ ...slideStyle, backgroundColor: '#f5f5f5', width: "330px", height: '400px', padding: '20px' }}>
                        <img src={third}  style={{ width: "330px", height: '400px'}}></img>
                    </div>
                    <div className='sldet' style={{ display: 'flex'}}>
                        <div>
                            <text style={{ marginTop: '50px', fontSize: "18px", fontWeight: "600", color: '#195c5b' }}>Bathroom</text>
                            <hr style={{ width: '110px' }}></hr>
                            <p style={{ color: '#6F7278', fontWeight: "600" }}>499$</p>
                        </div>

                        <div className='btnadd'>
                            <button>Add to Cart</button>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

// Slides ko thoda achha dikhane ke liye basic inline style
const slideStyle = {
    height: '300px',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '10px',
    fontSize: '24px'
};

export default MySlider;