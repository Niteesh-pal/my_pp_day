import { useState } from "react";
import "./App.css";

const images = [
    "https://drive.google.com/uc?export=view&id=1jdYSsvYs5NlcUD5Nd70ElKX1bcMNbmzv/view?usp=sharing",
    "https://drive.google.com/uc?export=view&id=1cCzkTjv5Z3HY0wQOpu2AJ-fyW71cZCgU/view?usp=sharing",
    "https://drive.google.com/uc?export=view&id=1yqRYt7AngId3w7rDzEcvwVI3GzU7B37m/view?usp=sharing",
    "https://drive.google.com/uc?export=view&id=1hL2R7JhczCkQKwcVHDRtDOreFjppqcY_/view?usp=sharing",
    "https://drive.google.com/uc?export=view&id=1myBfTd6OvBsEMZp6Egft_IMaMbTKkoC1/view?usp=sharing",
    "https://drive.google.com/uc?export=view&id=12YGfqeEHP3qkfgBWxVGaROjpj6D2uvKN/view?usp=sharing",
    "https://drive.google.com/uc?export=view&id=1StywRWPhwaUVvJq7STVyCjmkc7MndiRg/view?usp=sharing",
    "https://drive.google.com/uc?export=view&id=1FmCIp5g5V-nbZXcKheismjixkIstxMb_/view?usp=sharing"
];

function App() {
    const [noStyle, setNoStyle] = useState({});
    const [showGallery, setShowGallery] = useState(false);

    const [showHearts, setShowHearts] = useState(false);

    const createHeart = () => {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerText = "💖";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = 2 + Math.random() * 3 + "s";
        heart.style.fontSize = 20 + Math.random() * 20 + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    };


    const moveNoButton = () => {
        const maxX = window.innerWidth - 120;
        const maxY = 200;

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        setNoStyle({
            left: `${x}px`,
            top: `${y}px`
        });
    };

    return (
        <div className="app">
            {!showGallery && (
                <>
                    <h1>Hey My Love ❤️</h1>

                    <p className="text">
                        Even miles apart,
                        <br />
                        my heart never stopped choosing you.
                    </p>

                    <h2 className="question">
                        Will you be my Valentine? 💖
                    </h2>

                    <div className="buttons">
                        <button className="yes" onClick={() => {
                            setShowGallery(true);
                            setShowHearts(true);

                            const interval = setInterval(createHeart, 300);

                            setTimeout(() => {
                                clearInterval(interval);
                            }, 5000);
                        }}
                        >
                            YES 💕
                        </button>

                        <button
                            className="no"
                            style={noStyle}
                            onTouchStart={moveNoButton}
                            onClick={moveNoButton}
                        >
                            NO 😜
                        </button>
                    </div>
                </>
            )}

            {showGallery && (
                <>
                    <h1 className="love-text">You chose me ❤️</h1>

                    <p className="text">
                        Every memory proves one thing —
                        <br />
                        distance never stood a chance.
                    </p>

                    <div className="slider">
                        <div className="slide-track">
                            {images.concat(images).map((img, i) => (
                                <img key={i} src={img} alt="memory" />
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default App;
