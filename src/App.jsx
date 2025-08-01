
import React, { useState } from 'react';
import { CardList } from './Constants/CardList';
import {CardDetails} from './Constants/CardDetails'
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
 
  const [selectedCard, setSelectedCard] = useState('');

  return (
    <div className="d-flex vh-100 overflow-hidden bg-black">
      <div className="w-20 border-end overflow-auto" style={{ flexBasis: '20%', minWidth: '200px' }}>
        <CardList setSelectedCard={setSelectedCard} />
      </div>
      <div className="w-80 p-3" style={{ flexBasis: '80%', overflow: 'auto' }}>
        {selectedCard && <CardDetails card={selectedCard} />}
      </div>
    </div>
  );

}

export default App
