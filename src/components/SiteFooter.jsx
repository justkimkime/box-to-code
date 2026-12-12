import React from 'react';
import { PortfolioIcon } from './Icons.jsx';

export default function SiteFooter({ inert }) {
  return (
    <footer className="site-footer" inert={inert}>
      <small>© 2026 zitigerz</small>
      <a className="portfolio-link" href="https://portfolio.zitigerz.com/" aria-label="포트폴리오">
        <PortfolioIcon/>
      </a>
    </footer>
  );
}
