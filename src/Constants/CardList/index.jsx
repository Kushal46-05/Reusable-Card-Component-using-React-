import React from 'react';



const cards = [
    {
        id: 1,
        title: "Ducati Panigale V4 SP2",
        description: "The Ducati Panigale V4 SP2 is a high-performance superbike designed for track use, offering a blend of advanced technology and racing-derived features. It's characterized by its lightweight carbon fiber wheels, powerful Brembo brakes, and a suite of electronic rider aids. The SP2 builds upon the previous V4 SP, incorporating further enhancements for enhanced performance and handling on the track. The Ducati Panigale V4 SP2 is a high-performance superbike designed for track use, offering a blend of advanced technology and racing-derived features. It's characterized by its lightweight carbon fiber wheels, powerful Brembo brakes, and a suite of electronic rider aids. The SP2 builds upon the previous V4 SP, incorporating further enhancements for enhanced performance and handling on the track. ",
        image: "https://b1944490.smushcdn.com/1944490/wp-content/uploads/sites/28/2023/01/DucatiPanigaleV4SP26.jpg?lossy=2&strip=1&webp=1"
    },
    {
        id: 2,
        title: "Ducati Monster",
        description: "A modern take on the iconic naked bike, packing a 937cc Testastretta engine with 111 hp. It’s agile, lightweight, and features a minimalist trellis frame with sporty ergonomics. The Monster offers riding modes, cornering ABS, and a TFT display for a tech-savvy experience. Its muscular stance and signature tank design make it instantly recognizable.",
        image: "https://imgk.timesnownews.com/media/Ducati_Monster_wheelie.jpg"
    },
    {
        id: 3,
        title: "Ducati Multistrada V4 RS",
        description: "The most extreme Multistrada ever, powered by the Panigale-derived Desmosedici Stradale engine with 180 hp. It blends superbike performance with adventure touring comfort, featuring radar-based cruise control, titanium subframe, and Öhlins electronic suspension. Lightweight components and MotoGP-inspired design make it a true sport-touring beast. Ideal for riders who want no compromise between thrill and versatility.",
        image: "https://images.autox.com/uploads/2024/08/Ducati-Multistrada-V4-RS-1-.webp"
    },
    {
        id: 4,
        title: "Ducati Diavel V4",
        description: "A power cruiser with a bold personality, driven by a 1,158cc V4 Granturismo engine delivering 168 hp and 126 Nm torque. It combines muscle-bike aesthetics with supersport agility, thanks to its monocoque frame and single-sided swingarm. The quad-exit exhaust and floating tail design scream attitude. Packed with ride modes, launch control, and a full LED setup, it’s built to turn heads.",
        image: "https://cdn-fastly.motorcycle.com/media/2025/05/09/19161/2026-ducati-diavel-v4-rs-confirmed.jpg?size=720x845&nocrop=1"
    },
    {
        id: 5,
        title: "Ducati Streetfighter V4",
        description: "A stripped-down Panigale with a Joker-inspired face and biplane wings for downforce. Its 1,103cc V4 engine churns out 208 hp, backed by top-tier electronics like slide control, wheelie control, and quickshifter. Lightweight and aggressive, it’s engineered for street domination with track-level performance. The exposed mechanics and sharp lines amplify its raw appeal.",
        image: "https://i.cdn.newsbytesapp.com/images/l207_41291621334392.jpg"
    },
    {
        id: 6,
        title: "Ducati Scrambler Icon",
        description: "A retro-modern urban bike with an 803cc L-Twin engine producing 72 hp. It’s lightweight, playful, and customizable with vibrant color kits. Features include cornering ABS, traction control, and a 4.3” TFT display with smartphone connectivity. The teardrop tank, round LED headlight, and floating tail give it timeless charm. Perfect for city rides with a dash of rebellion.",
        image: "https://cdn-fastly.motorcycle.com/media/2023/04/18/12051/2023-ducati-scrambler-icon-review-first-ride.jpg?size=720x845&nocrop=1"
    }
    
];

const CardList = ({ setSelectedCard }) => {
    return (
        <div className="d-flex flex-column p-3 gap-3">
            { cards.map((card) => (
                <div
                    key={ card.id }
                    className="card cursor-pointer"
                    onClick={ () => setSelectedCard(card) }
                    style={ { cursor: 'pointer' } }
                >
                    <img src={ card.image } className="card-img-top" alt={ card.title } />
                    <div className="card-body">
                        <h5 className="card-title">{ card.title }</h5>
                    </div>
                </div>
            )) }
        </div>
    );
};

export  {CardList};