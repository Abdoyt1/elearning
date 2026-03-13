import React, { useState } from 'react';

const videos = [
  {
    id: '1',
    title: 'Éducation en ligne',
    author: 'Aiden Markram',
    price: '155$',
    image: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg',
    youtubeId: 'dQw4w9WgXcQ' // Remplacez par vos IDs réels
  },
  {
    id: '2',
    title: 'Planification d\'investissement',
    author: 'Joseph Anderson',
    price: '125$',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    id: '3',
    title: 'Conseil aux entreprises',
    author: 'Stewart Burgess',
    price: '227$',
    image: 'https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg',
    youtubeId: 'dQw4w9WgXcQ'
  },
  {
    id: '4',
    title: 'Santé et Bien-être',
    author: 'Aiden Markram',
    price: '222$',
    image: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg',
    youtubeId: 'dQw4w9WgXcQ'
  }
];

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto font-sans">
      {/* Header Section */}
      <div className="text-center mb-12">
        <p className="text-indigo-600 font-bold text-sm tracking-widest uppercase mb-2 flex justify-center items-center gap-2">
          <h3 className='text-[22px] font-semibold font-[Jost] text-[#4026E1] text-center mb-5 uppercase tracking-widest'>DERNIÈRE GALERIE VIDÉO</h3>
        </p>
        <h2 className="text-5xl font-bold font-[Jost] text-[#002935] text-center mb-16">
          Tutoriels vidéo qui changent la vie
        </h2>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videos.map((video) => (
          <div 
            key={video.id}
            className="group relative cursor-pointer overflow-hidden rounded-xl transition-transform duration-300 hover:-translate-y-2"
            onClick={() => setSelectedVideo(video.youtubeId)}
          >
            {/* Image & Overlay */}
            <div className="relative h-[400px]">
              <img 
                src={video.image} 
                alt={video.title} 
                className="w-full h-full object-cover"
              />
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90"></div>
              
              {/* Price Tag */}
              <span className="absolute top-4 right-4 bg-indigo-600 text-white text-sm font-bold px-3 py-1 rounded-full z-10">
                {video.price}
              </span>

              {/* Play Button Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 border-2 border-white/50 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-sm group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                </div>
              </div>

              {/* Text Info */}
              <div className="absolute bottom-6 left-0 right-0 text-center px-4">
                <h3 className="text-white font-bold text-xl mb-1 font-[Jost]">{video.title}</h3>
                <p className="text-gray-300 text-sm font-[Jost]">Par {video.author}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal (YouTube Player) */}
      {selectedVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="relative w-full max-w-4xl aspect-video">
            <button 
              className="absolute -top-10 right-0 text-white text-3xl hover:text-indigo-400"
              onClick={() => setSelectedVideo(null)}
            >
              &times;
            </button>
            <iframe
              className="w-full h-full rounded-lg shadow-2xl"
              src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoGallery;