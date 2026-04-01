'use client'
import { useState } from 'react';
import { motion } from 'framer-motion';

interface CountryInfo {
  universityName: string;
  stateCity: string;
  universityRank: string;
  programName: string;
  programDuration: string;
  applicationLink: string;
  supportEmail: string;
  supportPhone: string;
  admissionChance: string;
}

const countries: { [key: string]: CountryInfo } = {
  USA: {
    universityName: 'Harvard University',
    stateCity: 'Cambridge, MA',
    universityRank: '1',
    programName: 'Computer Science',
    programDuration: '4 years',
    applicationLink: 'https://www.harvard.edu',
    supportEmail: 'support@harvard.edu',
    supportPhone: '+1 617-495-1000',
    admissionChance: '80%',
  },
  UK: {
    universityName: 'University of Oxford',
    stateCity: 'Oxford, England',
    universityRank: '2',
    programName: 'Artificial Intelligence',
    programDuration: '4 years',
    applicationLink: 'https://www.ox.ac.uk',
    supportEmail: 'admissions@ox.ac.uk',
    supportPhone: '+44 1865 270000',
    admissionChance: '75%',
  },
  Canada: {
    universityName: 'University of Toronto',
    stateCity: 'Toronto, Ontario',
    universityRank: '3',
    programName: 'Machine Learning',
    programDuration: '4 years',
    applicationLink: 'https://www.utoronto.ca',
    supportEmail: 'admissions@utoronto.ca',
    supportPhone: '+1 416-978-2011',
    admissionChance: '70%',
  },
  Australia: {
    universityName: 'Australian National University',
    stateCity: 'Canberra, ACT',
    universityRank: '4',
    programName: 'Data Science',
    programDuration: '3 years',
    applicationLink: 'https://www.anu.edu.au',
    supportEmail: 'admissions@anu.edu.au',
    supportPhone: '+61 2 6125 5111',
    admissionChance: '65%',
  },
  Germany: {
    universityName: 'Technical University of Munich',
    stateCity: 'Munich, Bavaria',
    universityRank: '5',
    programName: 'Robotics',
    programDuration: '4 years',
    applicationLink: 'https://www.tum.de',
    supportEmail: 'admissions@tum.de',
    supportPhone: '+49 89 289 01',
    admissionChance: '85%',
  },
  France: {
    universityName: 'Sorbonne University',
    stateCity: 'Paris, Île-de-France',
    universityRank: '6',
    programName: 'Physics',
    programDuration: '3 years',
    applicationLink: 'https://www.sorbonne-universite.fr',
    supportEmail: 'admissions@sorbonne-universite.fr',
    supportPhone: '+33 1 44 27 44 27',
    admissionChance: '78%',
  },
  Japan: {
    universityName: 'University of Tokyo',
    stateCity: 'Tokyo, Kanto',
    universityRank: '7',
    programName: 'Engineering',
    programDuration: '4 years',
    applicationLink: 'https://www.u-tokyo.ac.jp',
    supportEmail: 'admissions@u-tokyo.ac.jp',
    supportPhone: '+81 3-3812-2111',
    admissionChance: '72%',
  },
  China: {
    universityName: 'Tsinghua University',
    stateCity: 'Beijing, Beijing',
    universityRank: '8',
    programName: 'Computer Engineering',
    programDuration: '4 years',
    applicationLink: 'https://www.tsinghua.edu.cn',
    supportEmail: 'admissions@tsinghua.edu.cn',
    supportPhone: '+86 10 6279 0000',
    admissionChance: '77%',
  },
  Singapore: {
    universityName: 'National University of Singapore',
    stateCity: 'Singapore, Singapore',
    universityRank: '9',
    programName: 'Information Systems',
    programDuration: '4 years',
    applicationLink: 'https://www.nus.edu.sg',
    supportEmail: 'admissions@nus.edu.sg',
    supportPhone: '+65 6516 6666',
    admissionChance: '76%',
  },
  South_Korea: {
    universityName: 'Seoul National University',
    stateCity: 'Seoul, Seoul',
    universityRank: '10',
    programName: 'Biomedical Engineering',
    programDuration: '4 years',
    applicationLink: 'https://www.useoul.edu',
    supportEmail: 'admissions@useoul.edu',
    supportPhone: '+82 2-880-5114',
    admissionChance: '70%',
  },
  // Add more countries and their details here
};

const EducationalInfo = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>('USA');
  const info = countries[selectedCountry] as CountryInfo;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto p-4"
    >
      <div className="text-center text-amber-400 font-bold text-2xl mb-4">Educational Information</div>
      <motion.div
        className="mb-4 p-2 border rounded bg-gradient-to-r from-amber-500 to-amber-200 text-white"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <select
          className="appearance-none bg-transparent border-none outline-none text-white w-full p-2"
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
        >
          {Object.keys(countries).map((country) => (
            <option key={country} value={country} className="bg-gray-950 text-white">{country}</option>
          ))}
        </select>
      </motion.div>
      <div className="grid grid-cols-1 gap-4">
        {Object.entries(info).map(([key, value]) => (
          <motion.div
            key={key}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <label className="block font-bold text-black">{key.split(/(?=[A-Z])/).join(' ')}</label>
            <input type="text" className="w-full p-2 border rounded text-black placeholder-black" value={value} readOnly />
          </motion.div>
        ))}
      </div>
      <div className="text-center text-amber-400 font-bold text-2xl mt-8 mb-4">Educational Assessment and Scores</div>
      <div className="grid grid-cols-1 gap-4">
        {['IELTS score required by university & government of destination country', 'GRE score required by university', 'GMAT score required by university', 'TOEFL'].map((label) => (
          <motion.div
            key={label}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <label className="block font-bold text-black">{label}</label>
            <input type="text" className="w-full p-2 border rounded text-black placeholder-black" value="Lorem Ipsum" readOnly />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default EducationalInfo;
