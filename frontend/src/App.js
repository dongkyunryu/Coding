import React, { useEffect, useState } from 'react';

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/sco')
      .then(res => res.json())
      .then(setItems);
  }, []);

  return (
    <div>
      <h1>Sco List</h1>
      <ul>
        {items.map(item => (
          <li key={item.coCd}>{item.coCd} - {item.coNm} - {item.usrYn}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
