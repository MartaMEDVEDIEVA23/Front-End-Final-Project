import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

import { doc, setDoc } from 'firebase/firestore';
import { authorise, db } from './firebase';

function Login() {
    const [emails, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSignedUp, setIsSignedUp] = useState(false);
    const [error, setError] = useState("");
    const [fullName, setFullName] = useState("");
    const [userName, setUserName] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        try {
            if (isSignedUp) {
                const credential = await createUserWithEmailAndPassword(authorise, emails, password);
                await setDoc(doc(db, "userDetailsFR", credential.user.uid), {
                    fullName: fullName,
                    useName: userName,       
                });
            }
            else { await signInWithEmailAndPassword(authorise, emails, password); }
            navigate("/");
        } catch (err) {
            console.error("Firebase error:", err);
            setError(err.message);
        }
    }





    return (
        <form onSubmit={handleSubmit}>
            <h2>{isSignedUp ? "Sign up" : "Log in"}</h2>
            <input type="email" placeholder="Email" value={emails} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password (6+ characters)" value={password} onChange={(e) => setPassword(e.target.value)} />


            {isSignedUp && (
                <>
                    <input type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                    <input type="text" placeholder="Username" value={userName} onChange={(e) => setUserName(e.target.value)} />
                </>
            )}
            <button type="button" onClick={() => setIsSignedUp(!isSignedUp)}>{isSignedUp ? "Already have an account? Log in" : "No account? Sign up"}</button>
            <button type="submit">{isSignedUp ? "Create account" : "Log in"}</button> {error && <p>{error}</p>}
        </form>
    );
}

export default Login;