import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="navigation">
      <h1>Personal Notes App</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/notes">Notes</Link></li>
        <li><Link to="/archives">Archives</Link></li>
        <li><Link to="/notes/new">Add Note</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;