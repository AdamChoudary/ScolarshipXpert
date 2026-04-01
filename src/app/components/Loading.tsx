// 'use client'
// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';
// import myimage from '/public/load.jpg';
// import { PuffLoader } from 'react-spinners';
// import type { CSSProperties } from 'react';




// const override: CSSProperties = {
//   display: 'block',
//   margin: '0 auto',
// };

// const Loading: React.FC = () => {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false); // Simulated loading delay
//     }, 1000);

//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) {
//     return (
//         <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
//         {/* Background Image */}
//         <div className="absolute inset-0">
//           <Image src={myimage} alt="myimage" layout="fill" />
//         </div>

//         {/* Content */}
       
//         <div className="absolute top-1/2 left-1/2 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 text-white text-center z-10">
//           <PuffLoader color={'#FFFFFF'} size={10} loading={loading} style={override} />
//            <div>
//         <h2 className="text-3xl gap-16">IMMIGRATION WEBSITE</h2>
//         </div>
//         </div>
//       </div>
//     );
//   }

//   return null;
// };

// export default Loading;
