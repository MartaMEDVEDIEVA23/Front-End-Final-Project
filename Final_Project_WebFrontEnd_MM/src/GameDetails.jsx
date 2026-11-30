import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function GameDetails() {
  const { id } = useParams();
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchGameDetails = async () => {
      try {
        const response = await fetch(`https://api.rawg.io/api/games/${id}?key=eab0b366d432427d8acfc92c97e5b3f2`);
        if (!response.ok) {
          throw new Error('Failed to fetch game details');
        }
        const gameData = await response.json();
        setData(gameData);
      } catch (error) {
        console.error(error);
      } 
    };

    fetchGameDetails();
  }, [id]);




  return (
  <h1>Details page for game {data.name}</h1>



);




  
}

export default GameDetails;