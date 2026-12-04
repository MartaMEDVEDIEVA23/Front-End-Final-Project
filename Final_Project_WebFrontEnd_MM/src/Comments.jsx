import { useState } from 'react';
import { collection, updateDoc, doc, addDoc, serverTimestamp, deleteDoc, query, where } from 'firebase/firestore';
import { db } from './firebase';
import './GamesDetails.css';



function Comments({ comment, allComments, user, UserInfo, gameId }) {
    const [seeReplies, setSeeReplies] = useState(false);
    const [replyText, setReplyText] = useState("");
    const [editing, setEditing] = useState(false);
    const [editedText, setEditedText] = useState("");
    const [replying, setReplying] = useState(false);
    const [deletedParent, setDeleted] = useState([])

    const createdAt = (c) =>  c.dateCreated?.seconds ?? Date.now() / 1000 ;
    const replies = allComments.filter((c) => c.mainCommentId === comment.id).sort((a, b) => createdAt(a) - createdAt(b));
    const owner = user && user.uid === comment.userId;



    async function handleReplySubmit(e) {
        e.preventDefault();
        if (!replyText.trim()) return;
        try {
            await addDoc(collection(db, "comments"), {
                Comment: replyText.trim(),
                DisplayName: UserInfo?.useName,
                gameId: Number(gameId),
                userId: user.uid,
                edited: false,
                mainCommentId: comment.id,
                dateCreated: serverTimestamp(),
                deleted: false
            });
            setReplyText("");
            setSeeReplies(true);
            setReplying(false);


        } catch (error) {
            console.error("Error adding reply: ", error);
        }
    }

    function handleEditSubmit() {
        setEditedText(comment.Comment);
        setEditing(true);
    }
    async function DeleteDelete(e) {
        try{
         await updateDoc(doc(db, "comments", e.id), {
                Comment: "This message was deleted",
                DisplayName: UserInfo?.useName,
                deleted: true

         });
        }catch(error) {console.log(error)}
    }

    async function handleEditSave(e) {
        e.preventDefault();
        if (!editedText.trim()) return;
        try {
           await updateDoc(doc(db, "comments", comment.id), {
            Comment: editedText.trim(),
            edited: true,
            });
            setEditing(false);
        } catch (error) {
            console.error("Error saving edit: ", error);
        }
    }

    return (
        <div className='Allcoments'>
            <div className='CommentSingleAll'>
            <p>{comment.DisplayName}</p>
            {editing ? (
                <form onSubmit={handleEditSave}>
                    <input type="text" value={editedText} onChange={(e) => setEditedText(e.target.value)} />
                    <button type="submit">Save</button>
                </form>
            ) : (

                <p className='CommentMessage'>{comment.Comment}
                    {comment.edited && <small>(edited)</small>}
           </p> )}

</div>
           {!editing && (
            <div className= "buttonundercomment">
                {user && !comment.deleted &&<button onClick={() => setReplying(!replying)}>Reply</button>}
                {owner && !comment.deleted &&<><button onClick={handleEditSubmit}>Edit</button>
                    <button onClick={() => DeleteDelete(comment)}>Delete</button>
                
                </>}
                {replies.length > 0 && <button onClick={() => setSeeReplies(!seeReplies)}>{seeReplies ? 'Hide' : 'Show'} ({replies.length})</button>}
                
            </div>

            )   }

            {replying && (
                <form onSubmit={handleReplySubmit}>
                    <input type="text" value={replyText} onChange={(e) => setReplyText(e.target.value)} />
                    <button type="submit">Submit</button>
                </form>
            )}

            {seeReplies && replies.map((reply) => (
                
                <div className="reply"key={reply.id}>
                    <Comments  comment={reply} allComments={allComments} user={user} UserInfo={UserInfo} gameId={gameId} />
                </div>
            ))}
        </div>
    );
}

export default Comments;