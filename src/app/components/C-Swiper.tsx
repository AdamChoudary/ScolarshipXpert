'use client';
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';
import CountryCard from './CountryCard';

const countries = [
  { name: 'Italy', code: 'IT' },
  { name: 'Hungary', code: 'HU' },
  { name: 'Germany', code: 'DE' },
  { name: 'China', code: 'CN' },
  { name: 'Turkey', code: 'TR' },
  { name: 'France', code: 'FR' },
  { name: 'Spain', code: 'ES' },
  { name: 'Georgia', code: 'GE' },
  { name: 'Malta', code: 'MT' },
  { name: 'Russia', code: 'RU' },
  { name: 'Philippines', code: 'PH' },
  { name: 'USA', code: 'US' },
  { name: 'UK', code: 'GB' },
  { name: 'Canada', code: 'CA' },
  { name: 'Belgium', code: 'BE' }
];

const CustomSwiper: React.FC = () => {
  const [countryData, setCountryData] = useState<{ name: string; flag: string }[]>([]);

  useEffect(() => {
    const fetchFlags = async () => {
      const data = await Promise.all(
        countries.map(async (country) => {
          const res = await fetch(`https://restcountries.com/v3.1/alpha/${country.code}`);
          const json = await res.json();
          return {
            name: country.name,
            flag: json[0].flags.png,
          };
        })
      );
      setCountryData(data);
    };

    fetchFlags();
  }, []);

  return (
    <div className="w-full flex items-center justify-center my-10">
      <Swiper
        spaceBetween={30}
        centeredSlides={true} // Ensure slides are centered
        slidesPerView="auto" // Set slides to take only the required space
        autoplay={{
          disableOnInteraction: false,
        }}
        speed={4000} // Adjust speed as needed for continuous motion
        loop={true} // Enable looping
        modules={[Autoplay]}
        className="mySwiper py-10"
        style={{ height: '100px' }} // Adjust the height of the Swiper
      >
        {countryData.map((country) => (
          <SwiperSlide
            key={country.name}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: 'auto', // Ensures that the slides take only necessary width
            }}
          >
            <CountryCard name={country.name} flag={country.flag} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CustomSwiper;
