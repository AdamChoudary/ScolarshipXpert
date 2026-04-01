// 'use client';
// import { useSession } from '@clerk/nextjs';
// import React, { useRef, useState } from 'react';
// import Navbar from '@/app/components/Navbar2';
// import Footer from '@/app/components/Footer3';
// import Background from '@/app/components/Background1';
// import { Label } from "@/components/label";
// import { Input } from "@/components/ui/input";
// import { FaCalendarAlt } from "react-icons/fa";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { MdManageAccounts } from 'react-icons/md';

// const AccountPage: React.FC = () => {
//   const { session } = useSession();
//   const [selectedDate, setSelectedDate] = useState<Date | null>(new Date("1999-05-02"));

//   // Create a ref for the date picker
//   const dateInputRef = useRef<HTMLInputElement>(null);

//   // Function to trigger the date picker when the icon is clicked
//   const handleCalendarIconClick = () => {
//     if (dateInputRef.current) {
//       dateInputRef.current.focus();
//     }
//   };

//   return (
//     <div className="relative min-h-screen flex flex-col">
//       <Background /> {/* Add the Background component here */}
//       <Navbar /> {/* Add the Navbar component here */}
//       <div className="flex-grow relative flex z-10 justify-center">
//         <aside className="relative z-20 w-1/5 bg-opacity-30 p-6 text-white flex flex-col backdrop-blur-md rounded-xl mt-16 ml-10 bg-black/50 items-center h-64">
//           <div className="flex flex-col items-center mb-6">
//             <div className="rounded-full bg-yellow-500 h-16 w-16 flex items-center justify-center text-2xl">
//               A
//             </div>
//             <div className="mt-4 text-center">
//               <div>{session?.publicUserData?.firstName} {session?.publicUserData?.lastName}</div>
//               <div>{session?.user?.primaryEmailAddress?.emailAddress}</div>
//             </div>
//           </div>
//           <nav className="w-full">
//             <ul className="space-y-4">
//               <li>
//                 <a href="#" className="flex h-10 w-full text-center items-center gap-1 hover:text-black hover:bg-[#FFF9EA] border-none bg-opacity-20  bg-gray-50 dark:bg-gray-50 dark:bg-opacity-20  text-white dark:text-white shadow-input rounded-lg px-3 py-2 text-sm  file:border-0 file:bg-transparent 
//           file:text-sm file:font-normal font-normal placeholder:text-white dark:placeholder-text-white 
//           focus-visible:outline-none focus-visible:ring-[1px]  focus-visible:ring-amber-400 dark:focus-visible:ring-amber-400
//            disabled:cursor-not-allowed disabled:opacity-50
//            dark:shadow-[0px_0px_1px_1px_var(--neutral-700)]
//            group-hover/input:shadow-none transition duration-400">
//                   <MdManageAccounts className='h-5 w-5'/>
//                   Account Setting
//                 </a>
//               </li>
//             </ul>
//           </nav>
//         </aside>

//         <main className="relative z-20 w-3/6 ml-6 mr-6 backdrop-blur-sm bg-black/50 bg-opacity-10 rounded-lg h-full p-8 flex flex-col justify-center mb-4 mx-4 mt-16 ">
//           <div className="max-w-2xl ml-16 mr-10">
//             <h1 className="text-2xl font-semibold text-amber-400 mb-6">Account Information</h1>
//             <form className="space-y-4">
//               <div>
//                 <Label>
//                   <label htmlFor="name" className="block text-sm mb-1 font-medium text-amber-400">
//                     Name
//                   </label>
//                   <Input
//                     type="text"
//                     id="name"
//                     name="name"
//                     defaultValue="Angela Zafirovska"
//                   />
//                 </Label>
//               </div>

//               <div>
//                 <Label>
//                   <label htmlFor="date" className="block text-sm mb-1 font-medium text-amber-400">
//                     Date
//                   </label>
//                   <div className="relative w-full">
//                     <DatePicker
//                       selected={selectedDate}
//                       onChange={(date: Date | null) => setSelectedDate(date)}
//                       dateFormat="dd/MM/yyyy" // Match the format shown in the image
//                       ref={dateInputRef} // Attach the ref to the date picker
//                       className="w-full pl-3 pr-10 py-2 rounded-lg border-none bg-[#ffffff33] text-white placeholder:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
//                       showPopperArrow={false} // Hide the popper arrow for a cleaner look
//                     />
//                     <FaCalendarAlt
//                       className="absolute top-1/2 right-3 transform -translate-y-1/2 text-white cursor-pointer"
//                       onClick={handleCalendarIconClick} // Trigger the date picker on icon click
//                     />
//                   </div>
//                 </Label>
//               </div>

//               <div>
//                 <Label>
//                   <label htmlFor="email" className="block text-sm mb-1 font-medium text-amber-400">
//                     Email
//                   </label>
//                   <Input
//                     type="email"
//                     id="email"
//                     name="email"
//                     defaultValue="riteshchandorkar79@gmail.com"
//                   />
//                 </Label>
//               </div>

//               <div className="flex justify-between items-center">
//                 <button
//                   type="submit"
//                   className="bg-[#FBC02D] text-black font-bold py-2 px-4 w-[220px] h-[45px] ml-44 mr-44 rounded-md shadow-sm hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
//                 >
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </main>
//       </div>
//       <Footer /> {/* Add the Footer component here */}
//     </div>
//   );
// };

// export default AccountPage;
