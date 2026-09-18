import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.brandContainer}>
        <NavLink to="/" className={styles.brand}>
          <span className={styles.brandIcon}>⚔️</span>
          <span className={styles.brandTitle}>D&D Character Tools</span>
          <span className={styles.brandEdition}>2024</span>
        </NavLink>
      </div>

      <nav className={styles.navLinks}>
        <NavLink
          to="/"
          className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          end
        >
          Home
        </NavLink>
        <NavLink
          to="/quick-build"
          className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
        >
          ⚡ Quick Build
        </NavLink>
        <NavLink
          to="/builder"
          className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
        >
          🛠️ Character Sheet
        </NavLink>
      </nav>
    </header>
  );
}
