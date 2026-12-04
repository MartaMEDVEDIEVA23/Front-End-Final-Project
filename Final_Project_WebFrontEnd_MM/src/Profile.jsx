import { useUser } from './LoggedUser.jsx';
import './GamesDetails.css';



function Profile() {
  const { user, UserInfo, loading } = useUser();



    if (loading) return <p>Loading...</p>;
    if (!user) return <p>Please log in.</p>;

    return (
<div>
    <h1>Welcome {UserInfo?.useName}</h1>
    <div className='infoDetails'>
    <h2>Your details</h2>
    <p>Full name: {UserInfo?.fullName}</p>
    <p>Username: {UserInfo?.useName}</p>
    <p>Email: {user?.email}</p>
    </div>
</div>


    )
}
export default Profile;