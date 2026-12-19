import React, { useState } from 'react';
import { StageEnvironment } from './components/StageEnvironment';
import { PassportBook3D } from './components/PassportBook3D';

export const App: React.FC = () => {
  const [spreadIndex, setSpreadIndex] = useState(0);

  return (
    <main className="app-root">
      <StageEnvironment spreadIndex={spreadIndex} />
      <PassportBook3D onSpreadChange={setSpreadIndex} />
    </main>
  );
};

export default App;
