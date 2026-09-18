import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomeView } from './features/home/HomeView.jsx';
import { QuickBuildWizard } from './features/quick-build/QuickBuildWizard.jsx';
import { CharacterBuilder } from './features/builder/CharacterBuilder.jsx';
import { CompendiumClassView } from './features/compendium/CompendiumClassView.jsx';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/quick-build" element={<QuickBuildWizard />} />
        <Route path="/builder" element={<CharacterBuilder />} />
        <Route path="/compendium/classes/:classId" element={<CompendiumClassView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
