import Carousel from "react-bootstrap/Carousel";
// import img from "components/img";

export function CustomCausals() {
    return (
        <Carousel>
        <Carousel.Item interval={1000}>
            <img style={{height:"70vh", width:"100vw"}} text="First slide" src="https://images.hdqwalls.com/download/vector-baryon-mode-naruto-rv-3000x2000.jpg"/>
            <Carousel.Caption>
            {/* <h3>First slide label</h3>
            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
            </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={500}>
            <img style={{height:"70vh", width:"100vw"}} text="Second slide" src="https://images.hdqwalls.com/download/anime-dragon-ball-yahiko-dy-3000x2000.jpg"/>
            <Carousel.Caption>
            {/* <h3>Second slide label</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p> */}
            </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
            <img style={{height:"70vh", width:"100vw"}} text="Third slide" src="https://images.hdqwalls.com/download/sakura-naruto-8k-ne-3000x2000.jpg"/>
            <Carousel.Caption>
            {/* <h3>Third slide label</h3>
            <p>
                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
            </p> */}
            </Carousel.Caption>
        </Carousel.Item>
        </Carousel>
    );
}


