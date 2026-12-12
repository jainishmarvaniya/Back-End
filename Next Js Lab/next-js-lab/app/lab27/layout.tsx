import React from 'react'
import Link from 'next/link';
function lab27layout({children}: {children: React.ReactNode}) {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary mb-3">
      <div className="container-fluid">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link" href="/lab27/prisma">Prisma</Link>
        </li>
      </ul>
    </div>
</nav>
      {children}
    </>
  )
}

export default lab27layout
