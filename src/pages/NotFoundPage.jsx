import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>404 - Page Not Found</h1>
      <p>Yang dicari ngga ada.</p>
      <Link to="/">Balik</Link>
    </div>
  );
}

export default NotFoundPage;