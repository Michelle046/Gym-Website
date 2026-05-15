import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, } from 'swiper/modules';
import 'swiper/css'
import 'swiper/css/effect-fade'
import '../../App.css'
function Hero() {
    return (
        <div className="hero">
            <Swiper
                slidesPerView={1}
                spaceBetween={0}
                modules={[Autoplay, EffectFade]}
                effect='fade'
                loop={true}
                autoplay={{
                    delay: 4000, disableOnInteraction: false
                }}
            > 
            <div className='head_stats'>
               
                <div className='stats'>
                    <h1>500+</h1>
                    <p className='pep'>Happy Members</p>
                    <p>Our community is growing fast</p>
                </div>
            
                <div className='stats'>
                    <h1>30+</h1>
                    <p className='pep'>Weekly Classes</p>
                    <p>Pick from various workouts</p>
                </div>
                <div className='stats'>
                    <h1>10</h1>
                    <p className='pep'>Certified Trainers</p>
                    <p>Guidance at every step</p>
                </div>
                <div className='stats'>
                    <h1>99%</h1>
                    <p className='pep'>Customer Satisfaction</p>
                    <p>We ensure your progress satisfaction</p>
                </div>
            </div>
                <SwiperSlide>
                    <div className='hero-wrap hero-wrap1'>
                        <div className="hero-content">
                            <h1>Live Your Best Life</h1>
                            <p>At IconCore Gyms, we believe that fitness is not just a destination; it a journey towards a healthier</p>
                            <button className='btn-1'>Get Started</button>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='hero-wrap hero-wrap2'>
                        <div className="hero-content">
                            <h1>Train The Fighter In You</h1>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, placeat! </p>
                            <button className='btn-1'>Get Started</button>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='hero-wrap hero-wrap3'>
                        <div className="hero-content">
                            <h1>Transform Your Body And Mind</h1>
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Atque ut officia ipsa deserunt.</p>
                            <button className='btn-1'>Get Started</button>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
   
        
        </div>
    );
}

export default Hero