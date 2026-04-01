import React from 'react';

interface CountryCardProps {
  name: string;
  flag: string;
}

const CountryCard: React.FC<CountryCardProps> = ({ name, flag }) => {
  return (
    <div className="custom-card flex items-center bg-white shadow-lg h-20 w-60">
      <img src={flag} alt={`${name} flag`} className="w-16 left-0 object-cover " />
      <p className="text-sm font-bold text-black">{name}</p>
    </div>
  );
};

export default CountryCard;
