import React from 'react';
import Button from '@mui/material/Button';

function LoginButton() {
  return (
    <a href="http://localhost:8080/oauth2/authorization/github">
      <Button variant="outlined">Login with Github</Button>
    </a>
  );
}

function Landing(){
    return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <LoginButton />
    </div>
    );
}


export default Landing;