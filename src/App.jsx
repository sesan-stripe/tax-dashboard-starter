import { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Agentation } from 'agentation';
import prototypes from './prototypes/index';
import PrototypeList from './PrototypeList';

export default function App() {
  return (
    <Suspense fallback={null}>
      <Analytics />
      <Agentation />
      <Routes>
        {prototypes.map((p) => (
          <Route
            key={p.id}
            path={`${p.id}/*`}
            element={<p.component basePath={`/${p.id}`} />}
          />
        ))}
        <Route path="/" element={<Navigate to="/prototype1" replace />} />
        <Route path="*" element={<Navigate to="/prototype1" replace />} />
      </Routes>
    </Suspense>
  );
}
