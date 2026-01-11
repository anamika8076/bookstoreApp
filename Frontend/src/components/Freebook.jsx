import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../list.json"
import Cards from './Cards';
function Freebook() {
    const filterData = list.filter((data) => data.category === "Free");
    var settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    return (
        <><div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-20">
            <div>
                <h1 className='font-semibold text-xl pb-2'>Free offered courses</h1>
            <p>
                Expand your knowledge beyond books with our free courses, designed for curious readers and lifelong learners. From literature insights to skill-building topics, these courses help you learn, grow, and explore new ideas—completely free and available anytime within the app.
            </p>

            </div>

        
            <div>
                <Slider {...settings}>
                {filterData.map((item)=>(
                    <Cards item={item} key={item.id}/>
                ))}
                    
                </Slider>
            </div>
            </div></>

    )
}

export default Freebook