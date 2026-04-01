'use client'
import React, { useState } from "react";

export default function DragAndDrop() {
	const [dragging, setDragging] = useState(false);
	const [file, setFile] = useState<File | null>(null);

	const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		setDragging(true);
	};

	const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		setDragging(false);
	};

	const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		setDragging(false);
		const droppedFile = e.dataTransfer.files[0];
		if (
			droppedFile &&
			(droppedFile.type.startsWith("image/") ||
				droppedFile.type === "application/pdf" ||
				droppedFile.name.endsWith(".docx"))
		) {
			setFile(droppedFile);
		}
	};

	const handleBrowseFile = (e: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFile = e.target.files && e.target.files[0];
		if (
			selectedFile &&
			(selectedFile.type.startsWith("image/") ||
				selectedFile.type === "application/pdf" ||
				selectedFile.name.endsWith(".docx"))
		) {
			setFile(selectedFile);
		}
	};

	const formatFileSize = (size: number) => {
		if (size < 1024) return `${size} bytes`;
		if (size < 1048576) return `${(size / 1024).toFixed(2)} KB`;
		return `${(size / 1048576).toFixed(2)} MB`;
	};

	return (
		<div className="w-full h-full flex flex-col items-center justify-center">
			<div className="w-3/4 h-36 my-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-opacity-50 bg-gray-50">
				<div
					className={`flex flex-col items-center justify-center w-full h-full ${
						dragging ? "bg-yellow-100" : ""
					}`}
					onDragOver={handleDragOver}
					onDragLeave={handleDragLeave}
					onDrop={handleDrop}
				>
					<div className="flex flex-col items-center">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							className="h-10 w-10 text-gray-500"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M3 15a4 4 0 006 3.464A4 4 0 0017 17a4 4 0 003-4V6a4 4 0 00-4-4H8a4 4 0 00-4 4v9z"
							/>
						</svg>
						<p className="mt-2 text-gray-500">Drag and drop files here</p>
					</div>
					<input
						id="file-upload"
						type="file"
						accept="image/*,application/pdf,.docx"
						className="hidden"
						onChange={handleBrowseFile}
					/>
					<label
						htmlFor="file-upload"
						className="mt-2 px-4 py-2 bg-yellow-500 text-white rounded cursor-pointer"
					>
						Browse file
					</label>
				</div>
			</div>
			{file && (
				<div className="mt-4 w-3/4 px-4 text-sm text-gray-700 border border-gray-300 p-2 rounded-lg flex items-center justify-between">
					<div className="flex items-center">
						{file.type === "application/pdf" && (
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-10 w-10 text-red-500"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M7 7h10M7 11h10m-7 4h7M3 7h1a1 1 0 011 1v8a1 1 0 01-1 1H3V7z"
								/>
							</svg>
						)}
						{file.type.startsWith("image/") && (
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-10 w-10 text-blue-500"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M5 3v4a1 1 0 01-1 1H3a1 1 0 00-1 1v6a1 1 0 001 1h16a1 1 0 001-1v-6a1 1 0 00-1-1h-1a1 1 0 01-1-1V3H5zm8 11a4 4 0 110-8 4 4 0 010 8z"
								/>
							</svg>
						)}
						{file.name.endsWith(".docx") && (
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-10 w-10 text-blue-500"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M3 7h18M3 11h18M3 15h18M3 19h18"
								/>
							</svg>
						)}
						<div className="ml-4">
							<p className="text-gray-900 font-medium">{file.name}</p>
							<p className="text-gray-600">{formatFileSize(file.size)}</p>
						</div>
					</div>
					<div>
						<button
							onClick={() => setFile(null)}
							className="text-red-500 hover:text-red-700"
						>
							Remove
						</button>
					</div>
				</div>
			)}
		</div>
	);
}
