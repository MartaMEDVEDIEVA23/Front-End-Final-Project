import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './GamesDetails.css';
import { useUser } from './LoggedUser.jsx';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { collection, query, where } from "firebase/firestore";






function GameDetails() {
  const Key = "eab0b366d432427d8acfc92c97e5b3f2";
  const { id } = useParams();
  const [data, setData] = useState([]);
  const { user, UserInfo, loading } = useUser();
const [comments, setComments] = useState([]);

  const [Screenshots, SetScreenshots] = useState([]);


  async function fetchGameDetails(RequestFor = "") {


    const params = new URLSearchParams({ key: Key });
    if (RequestFor === "/screenshots") params.set("page_size", 10);


    const rep = await fetch(`https://api.rawg.io/api/games/${id}${RequestFor}?${params}`);
    if (!rep.ok) throw new Error("Failed at fetting games Please fix it Marta");
    return rep.json();
  }



  useEffect(() => {


    fetchGameDetails().then((data) => { setData(data); });
    fetchGameDetails("/screenshots").then((data) => { SetScreenshots(data.results); });

    const q = query(collection(db, "comments"), where("gameId", "==", Number(id)));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setComments(querySnapshot.docs.map((c) => ({id: c.id, ...c.data()})));
    });
      //list.sort((a, b) => time(b) - time(a));

    }, [id]);



    return (
      <div>
        <h1>{UserInfo?.fullName}</h1>

        <div className="GameCard">
          <img id="gameImage" src={data.background_image} alt={data.name} />
          <h2 className="Text" style={{ mixBlendMode: "difference" }}>
            {data.name}
          </h2>
        </div>
        <div className="ScreenshotsContainer">
          <h3>Screenshots {Screenshots.length}</h3>
          <div className="screenshots">
            {Screenshots.map((screenshot) => (
              <img key={screenshot.id} src={screenshot.image} alt="Screenshot" className="img" />
            ))}
          </div>
        </div>

        <div className="DescriptionSection">

          <h3>Description</h3>
          <div dangerouslySetInnerHTML={{ __html: data.description }} />
        </div>
        <div className="CommetsSection">

          <h3>Comments</h3>
          <button className="addcomment">+</button>
          {comments.map((comment) => (
            <div className="commentBox">
              <p className="commenterName">{comment.DisplayName}</p>
              <p><strong>{comment.Comment}</strong></p>
            </div>
          ))}

        </div>

      </div>


    );





  }

export default GameDetails;