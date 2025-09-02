import React from 'react';
import UserProfileManager from './UserProfileManager';

function App() {
  return (
    <div className="container">
      <header>
        <h1>React Props Program</h1>
        <p>Demonstrating component communication through props</p>
      </header>

      <div className="demo-panel">
        <h2>User Profile</h2>
        <UserProfileManager />
      </div>

      <div className="footer">
        <p>React Props Demonstration | React {React.version}</p>
      </div>
    </div>
  );
}

export default App;