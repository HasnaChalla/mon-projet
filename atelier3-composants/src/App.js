import React from 'react';

export const userData = {
  firstName: 'Hamza',
  lastName: 'LAMBARA',
  title: 'Software Engineer'
};

export const User = () => {
  return (
    <div id="user">
      <h2>{userData.firstName} {userData.lastName}</h2>
      <p>{userData.title}</p>
    </div>
  );
};

const App = () => {
  return (
    <div id="app">
      <h1>TIME TO PRACTICE</h1>
      <p>Welcome on board of this course! You got this</p>
      <User />
    </div>
  );
};

export default App;