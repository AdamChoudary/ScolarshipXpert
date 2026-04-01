import Image from 'next/image';

const BlogSection = () => {
  return (
    <section className="min-h-screen bg-center bg-cover bg-no-repeat" style={{ backgroundImage: "url('/path-to-your-background-image.jpg')" }}>
      <div className="bg-black bg-opacity-60 h-full w-full">
        <div className="container mx-auto px-6 py-12">
          <header className="text-center text-yellow-400 text-4xl font-bold mb-10">
            <h1>IMMIGRATION WEBSITE</h1>
          </header>
          <h2 className="text-white text-3xl text-center mb-8">Blogs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
              <Image src="/path-to-image1.jpg" alt="Study MBA in UK" width={400} height={200} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">Study MBA With UK Student Visa Consultants in Pakistan</h3>
              </div>
            </div>
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
              <Image src="/path-to-image2.jpg" alt="UK Student Visa Process" width={400} height={200} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">Knowing All About The UK Student Visa Process</h3>
              </div>
            </div>
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
              <Image src="/path-to-image3.jpg" alt="UK Immigration Framework" width={400} height={200} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">Best UK Immigration Framework for 2024</h3>
              </div>
            </div>
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
              <Image src="/path-to-image4.jpg" alt="Post-Study Work Visa" width={400} height={200} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">PSW: Post-Study Work Visa for Pakistani Student</h3>
              </div>
            </div>
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
              <Image src="/path-to-image5.jpg" alt="Studying International Business" width={400} height={200} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">Studying International Business in the UK</h3>
              </div>
            </div>
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
              <Image src="/path-to-image6.jpg" alt="UK Changes for Pakistani Students" width={400} height={200} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">Recent UK’s Changes & Opportunities For Pakistani Students</h3>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-8">
            <div className="flex space-x-2">
              <button className="w-10 h-10 bg-yellow-400 rounded-full text-white font-bold">1</button>
              <button className="w-10 h-10 bg-gray-700 rounded-full text-white font-bold">2</button>
              <button className="w-10 h-10 bg-gray-700 rounded-full text-white font-bold">3</button>
              <button className="w-10 h-10 bg-gray-700 rounded-full text-white font-bold">4</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
