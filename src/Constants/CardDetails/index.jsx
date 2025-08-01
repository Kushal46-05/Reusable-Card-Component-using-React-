import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';



const CardDetails = ({ card }) => {
    return (
        <div className="card d-flex flex-column">
            
            
            <img src={ card.image } className=" card-img-top" alt={ card.title } height={"500px"} />
            <div className="card-body d-flex flex-column">
                <h2 className="card-title">{ card.title }</h2>
                <div className="overflow-auto p-2 description fs-5" style={ { height: '160px' } }>
                    <p className="card-text">{ card.description }</p>
                </div>


            </div>
        </div>
    );
};

export {CardDetails};