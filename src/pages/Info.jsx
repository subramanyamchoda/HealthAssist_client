import React from 'react'

const Info = () => {
  return (
    <>
        <section className="text-gray-600 body-font">
  <div className="container max-w-7xl px-5 py-5 mx-auto">
    <div className="flex flex-wrap -mx-4 -mb-5 text-center">
      <div className="sm:w-1/2 mb-2 px-4">
        <div className="rounded-lg h-115 overflow-hidden">
          <img alt="content" className="object-cover object-center h-full w-full" src="bot.png" />
        </div>
        <h2 className="title-font text-2xl font-medium text-gray-900 mt-2 mb-2">Symptom Checker</h2>
        <p className="leading-relaxed text-base">Enter your symptoms to receive home remedies and directions to hospitals near you. <br />
         You can describe symptoms like <span className="italic text-gray-600">“headache, fever, cough”</span>. Our assistant provides personalized suggestions and care pathways.</p>
        {/* <button className="flex mx-auto mt-2 text-white bg-indigo-500 border-0 py-2 px-5 focus:outline-none hover:bg-indigo-600 rounded">Button</button> */}
      </div>
      <div className="sm:w-1/2 mb-2 px-4">
        <div className="rounded-lg h-115 overflow-hidden">
          <img alt="content" className="object-cover object-center h-full w-full" src="skin.png"/>
        </div>
        <h2 className="title-font text-2xl font-medium text-gray-900 mt-2 mb-2">Skin Disease Prediction</h2>
        <p className="leading-relaxed text-base">Upload an image of a skin condition to get AI-powered health predictions. <br />
       </p>
        Our model detects issues like acne, eczema, fungal infections, and more.
              Get quick insights, first-aid tips, and when to consult a doctor.
        {/* <button className="flex mx-auto mt-2 text-white bg-indigo-500 border-0 py-2 px-5 focus:outline-none hover:bg-indigo-600 rounded">Button</button> */}
      </div>
    </div>
  </div>
</section>
    </>
  )
}

export default Info