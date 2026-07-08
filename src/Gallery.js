import React from 'react'
import img1 from './images/images1.png'
import img2 from './images/images2.png'
import img3 from './images/images3.png'
import img4 from './images/images4.png'
import img5 from './images/images5.png'
import img6 from './images/images6.png'
import img7 from './images/images7.png'
import img8 from './images/images8.png'
import './Gallery.css'

const data = [
  { id: 1, imgsrc: img1 },
  { id: 2, imgsrc: img2 },
  { id: 3, imgsrc: img3 },
  { id: 4, imgsrc: img4 },
  { id: 5, imgsrc: img5 },
  { id: 6, imgsrc: img6 },
  { id: 7, imgsrc: img7 },
  { id: 8, imgsrc: img8 },
]

export default function Gallery() {
  return (
    <div className="gallery-page">
      <h1>Image Gallery</h1>

      <div className="grid">
        {data.map((item) => (
          <img key={item.id} src={item.imgsrc} alt="gallery" />
        ))}
      </div>
    </div>
  )
}