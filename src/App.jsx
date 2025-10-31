import React, { useState, useEffect } from 'react';
import Login from './Login';
import Donation from './Donation';
import { auth } from './firebase';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="App">
      {user ? <Donation /> : <Login />}
    </div>
  );
}

export default App;
