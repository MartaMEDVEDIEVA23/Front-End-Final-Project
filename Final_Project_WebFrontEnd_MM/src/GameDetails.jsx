import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './GamesDetails.css';
import { useUser } from './LoggedUser.jsx';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { collection, query, where, addDoc, serverTimestamp } from "firebase/firestore";

import Comments from './Comments.jsx';




function GameDetails() {
  const Key = "eab0b366d432427d8acfc92c97e5b3f2";
  const { id } = useParams();
  const [data, setData] = useState([]);
  const { user, UserInfo, loading } = useUser();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [buttonClicked, setButtonClicked] = useState(false);
  const [Screenshots, SetScreenshots] = useState([]);
  const [newCommentText, setNewCommentText] = useState("");



  async function fetchGameDetails(RequestFor = "") {


    const params = new URLSearchParams({ key: Key });
    if (RequestFor === "/screenshots") params.set("page_size", 10);


    const rep = await fetch(`https://api.rawg.io/api/games/${id}${RequestFor}?${params}`);
    if (!rep.ok) throw new Error("Failed at fetting games Please fix it Marta");
    return rep.json();
  }


  function InfoPopUp() {
    window.confirm("You need to be logged in to add comments");
  }



  useEffect(() => {


    fetchGameDetails().then((data) => { setData(data); });
    fetchGameDetails("/screenshots").then((data) => { SetScreenshots(data.results); });


    const q = query(collection(db, "comments"), where("gameId", "==", Number(id)));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setComments(querySnapshot.docs.map((c) => ({ id: c.id, ...c.data() })));
    });
    //list.sort((a, b) => time(b) - time(a));
    return unsubscribe;


  }, [id]);

  async function addComments(e) {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      await addDoc(collection(db, "comments"), {
        Comment: newComment.trim(),
        DisplayName: UserInfo?.useName,
        gameId: Number(id),
        userId: user.uid,
        edited: false,
        mainCommentId: null,
        dateCreated: serverTimestamp(),
        deleted: false



      });
      setNewComment("");
      setButtonClicked(false)

    }
    catch (error) {
      console.error("Error adding comment: ", error);
    }
  }
  const time = (c) =>  c.dateCreated?.seconds ?? Date.now() / 1000 ;
  const sortedComments = comments.filter((c) => !c.mainCommentId).sort((a, b) => time(b) - time(a));


  return (
    <div>
      <div className="GameCard">
        <img id="gameImage" src={data.background_image} alt={data.name} />
        <h2 className="Text" style={{ mixBlendMode: "difference" }}>
          {data.name}
        </h2>
      </div>

      <div className='AllNoimg'>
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
        <div class  = "GameDesc"dangerouslySetInnerHTML={{ __html: data.description }} />
      </div>
      <div className="CommetsSection">
        <div className='CommentsHeader'>
        <h3>Comments</h3>
        <button className="addcomment" onClick={!user ? InfoPopUp : () => setButtonClicked(prev => !prev)}>{buttonClicked ? "−" : "+"}
        </button>
        </div>

        {user && (


          <form onSubmit={addComments}>

            <>
              {buttonClicked && (
                <div className="addCommentSection">
                  <textarea  type="text" className ="InputComment" placeholder="Add a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} />
                  <button type="submit" className="submitComment">
                    Submit
                  </button>
                </div>
              )
              }
            </>
          </form>
        )}





        {sortedComments.map((comment) => (
          <Comments
            key={comment.id}
            comment={comment}
            allComments={comments} 
            user={user}
            UserInfo={UserInfo}
            gameId={id}
          />


        ))}

      </div>
      </div>

    </div>


  );





}

export default GameDetails;