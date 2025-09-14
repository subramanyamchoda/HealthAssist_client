import React from 'react'

const Images = () => {
  return (
    <>
        <section className="text-gray-600 body-font">
  <div className="container max-w-7xl px-5 py-24 mx-auto flex flex-wrap">

    <div className="flex flex-wrap md:-m-2 -m-1 ">
      <div className="flex flex-wrap w-1/2">
        <div className="md:p-2 p-1 w-1/2 ">
          <img alt="gallery" className="w-full object-cover h-full object-center block  rounded-2xl" src="home.png"/>
        </div>
        <div className="md:p-2 p-1 w-1/2">
          <img alt="gallery" className="w-full object-cover h-full object-center block  rounded-2xl" src="home1.png"/>
        </div>
        <div className="md:p-2 p-1 w-full">
          <img alt="gallery" className="w-full h-full object-cover object-center block  rounded-2xl" src="skin1.png"/>
        </div>
      </div>
      <div className="flex flex-wrap w-1/2">
        <div className="md:p-2 p-1 w-full">
          <img alt="gallery" className="w-full h-full object-cover object-center block  rounded-2xl" src="bot1.png"/>
        </div>
        <div className="md:p-2 p-1 w-1/2">
          <img alt="gallery" className="w-full object-cover h-full object-center block  rounded-2xl" src="skin.png"/>
        </div>
        <div className="md:p-2 p-1 w-1/2">
          <img alt="gallery" className="w-full object-cover h-full object-center block  rounded-2xl" src="bot.png"/>
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  )
}

export default Images