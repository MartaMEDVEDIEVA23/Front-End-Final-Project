import GamesHub from './GamesHub';
import GameDetails from './GameDetails';
import Login from './Login';
import { signOut } from 'firebase/auth';
import { authorise } from './firebase';
import { Routes, Route, Link } from 'react-router-dom';
import { useUser } from './LoggedUser.jsx';
import './App.css';

function App() {
 
  const { user, userInfo, loading } = useUser();
  function handleLogout() {
    window.confirm("Are you sure you want to log out?") && signOut(authorise);
  }  
  return (

    <div className="App">
      <nav>
        <Link to="/" className="MainButtons">Home</Link>


        {userInfo && <h1 className="MainButtons">Welcome, {userInfo.fullName}</h1>}
        {!loading && (user ? <button className="AA" onClick={handleLogout}>Log out ({user.email})</button> : <Link className="MainButtons" to="/login">Log in</Link>)}


      </nav>


      <h1>Games Hub</h1>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<GamesHub />} />
        <Route path="/game/:id" element={<GameDetails />} />
      </Routes>

    </div>
  );
}
export default App;