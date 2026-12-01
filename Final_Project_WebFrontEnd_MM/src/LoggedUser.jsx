import React from 'react'
import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { authorise,db } from './firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { createContext, useContext } from 'react';

const UserContext = createContext(null);

export function LoggedUser({children}) {
     const [user, setUser] = useState(null);
  const [UserInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const userState = onAuthStateChanged(authorise, (user) =>{        
        setUser(user),
    setLoading(false    )});

       

    return userState;
  }, []);

  useEffect(() => {
    if (!user) {
      setUserInfo(null);
      return;
    }
    const userSnapshot = onSnapshot(doc(db, "userDetailsFR", user.uid),(snap) => setUserInfo(snap.exists() ? snap.data() : null));
    return userSnapshot;
  }, [user]);



  return (
    <UserContext.Provider value={{ user, UserInfo, loading }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext);
    if (!context) {throw new Error("useUser must be used within a UserProvider");}
  return context;
}


