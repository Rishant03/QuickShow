import React, { useState } from 'react'
import { dummyTrailers } from '../assets/assets'
import ReactPlayer from 'react-player'
import BlurCircle from './BlurCircle'
import { PlayCircleIcon } from 'lucide-react'

const TrailersSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0])

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden relative">
      <p className="text-gray-300 font-medium text-lg max-w-[960px] mx-auto">
        Trailers
      </p>

      <div className="relative mt-6 flex justify-center">
        <BlurCircle top="-100px" right="-100px" />
        <div className="w-full max-w-[960px] aspect-video rounded-lg overflow-hidden">
          <ReactPlayer
            url={currentTrailer.videoUrl}
            controls
            playing
            muted
            width="100%"
            height="100%"
        />
      </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto">
        {dummyTrailers.map((trailer) => (
          <div 
            key={trailer.image} 
            onClick={() => setCurrentTrailer(trailer)} 
            className="relative cursor-pointer transition duration-300 hover:translate-y-1"
          >
            <img 
              src={trailer.image} 
              alt="trailer" 
              className="rounded-lg w-full h-full object-cover brightness-75" 
            />
            <PlayCircleIcon 
              strokeWidth={1.6} 
              className="absolute top-1/2 left-1/2 w-8 h-8 md:w-12 md:h-12 
                         transform -translate-x-1/2 -translate-y-1/2 text-white" 
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrailersSection
