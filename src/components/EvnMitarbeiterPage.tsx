import React from 'react';
import { ReactProviders } from './ReactProviders';
import { Header } from './Header';
import { EvnMitarbeiter } from '../react-pages/EvnMitarbeiter';
import { Footer } from './Footer';

export function EvnMitarbeiterPage() {
  return (
    <ReactProviders>
      <Header />
      <EvnMitarbeiter />
      <Footer />
    </ReactProviders>
  );
}
