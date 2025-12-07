import React from 'react'

const Card = ({ elem }) => {

    return (
        <div className="group cursor-pointer w-48">
            <a href={elem.url} target="_blank" rel="noreferrer">
                
                <div className="h-55 w-full  mt-2 rounded-md overflow-hidden relative  ">

                    {/* Image */}
                    <img 
                        src={elem.download_url}
                        alt={elem.author}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute bottom-0  left-0 right-0 h-16 bg-gradient-to-t from-black/80 to-transparent"></div>

                </div>

                {/* Author */}
                <h2 className="text-sm font-semibold mt-2 text-gray-200 group-hover:text-amber-400 transition-colors">
                    {elem.author}
                </h2>
            </a>
        </div>
    )
}

export default Card
