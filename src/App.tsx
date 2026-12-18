import React from 'react';
import { StageEnvironment } from './components/StageEnvironment';
import { PassportBook3D } from './components/PassportBook3D';

export const App: React.FC = () => {
  return (
    <main className="app-root">
      <StageEnvironment />
      <PassportBook3D />
    </main>
  );
};

export default App;
