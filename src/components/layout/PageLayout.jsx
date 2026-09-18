import React from 'react';
import { Navbar } from './Navbar.jsx';
import styles from './PageLayout.module.css';

export function PageLayout({ children, maxWidth = '1400px' }) {
  return (
    <div className={styles.wrapper}>
      <Navbar />
      <main className={styles.main} style={{ maxWidth }}>
        {children}
      </main>
    </div>
  );
}
