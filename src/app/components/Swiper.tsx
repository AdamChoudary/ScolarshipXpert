'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay'; // Add this line to import autoplay styles
import { Autoplay, FreeMode, Pagination } from 'swiper/modules';
import ProfileCard from './ProfileCard';
import ProfileCard3 from './ProfileCard3';
import ProfileCard1 from './ProfileCard1';
import ProfileCard2 from './ProfileCard2';

const CustomSwiper: React.FC = () => {
  return (
    <div className="w-full flex items-center justify-center py-8">
      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        className="mySwiper w-full max-w-6xl"
        modules={[Autoplay, FreeMode, Pagination]} // Add the necessary modules here
        autoplay={{ // Add the autoplay configuration
          delay: 3500,
          disableOnInteraction: false,
        }}
        breakpoints={{ // Add responsive breakpoints
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 1,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1280: {
            slidesPerView: 2,
            spaceBetween: 50,
          },
        }}
      >
        <SwiperSlide><ProfileCard /></SwiperSlide>
        <SwiperSlide><ProfileCard3 /></SwiperSlide>
        <SwiperSlide><ProfileCard1 /></SwiperSlide>
        <SwiperSlide><ProfileCard2 /></SwiperSlide>
        <SwiperSlide><ProfileCard /></SwiperSlide>
        <SwiperSlide><ProfileCard3 /></SwiperSlide>
        <SwiperSlide><ProfileCard1 /></SwiperSlide>
        <SwiperSlide><ProfileCard2 /></SwiperSlide>
      </Swiper>
    </div>
  );
};

export default CustomSwiper;
