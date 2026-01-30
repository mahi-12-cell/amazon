// import React from "react";
// import { Carousel } from "react-responsive-carousel";

// import {images as img} from "./img/data";       
// import "react-responsive-carousel/lib/styles/carousel.min.css"; 


// function CarouselEffect() {
//   return (
//     <div>
//       <Carousel
//         autoplay={true}
//         infiniteLoop={true}
//         showIndicators={false}
//         showThumbs={false}
//       >
//         {
//         img.map((imagesitemlink) => {
//           return <img src={imagesitemlink} />;
//         })
//         }
//       </Carousel>
//       {/* <div ClassName={Classes.hero__image}>
        
//       </div> */}
//     </div>
//   )
// }

// export default CarouselEffect;
import React from "react";
import { Carousel } from "react-responsive-carousel";

import { images as img } from "./img/data";
import Classes from "./Carouselmodule.css"; // CSS Modules import
import "react-responsive-carousel/lib/styles/carousel.min.css";

function CarouselEffect() {
  return (
    <div>
      <Carousel autoPlay infiniteLoop showIndicators={false} showThumbs={false}>
        {img.map((imagesitemlink, index) => (
          <img key={index} src={imagesitemlink} alt={`Slide ${index + 1}`} />
        ))}
      </Carousel>

      {/* Gradient overlay */}
      <div className={Classes.hero__image}></div>
    </div>
  );
}

export default CarouselEffect;

