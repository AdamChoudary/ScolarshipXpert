import Link from "next/link";
import React from "react";

export default function Main() {
	return (
		<>
			<div className="relative">
				<div
					className="bg-cover bg-center h-[89.2vh] w-full bg-opacity-80"
					style={{
						backgroundImage: `url(${"/bg.png"})`,
					}}
				></div>
				<div className="absolute top-[18rem] left-20 flex flex-col gap-3">
					<h1 className="text-4xl w-[80%] font-bold text-yellow-600">
						Do You Want To Study Aboard?
					</h1>
					<p className="text-white w-[80%] font-semibold">
						Let AI Guide Your Deceion On Where to Live, Work and Excel
					</p>
					<p className="text-white font-semibold">
						travel Aboard Safely Without Relying On Travel Agents.
					</p>
					<Link href={"/resume"} className="text-center bg-yellow-500 px-5 py-2 w-40 text-black rounded-lg active:shadow-inner active:shadow-gray-500">Get Started</Link>
				</div>
			</div>
		</>
	);
}
