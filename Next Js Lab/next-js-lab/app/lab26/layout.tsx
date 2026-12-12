import React from 'react'
import Link from 'next/link';

function layoutlab26({children}: {children: React.ReactNode}) {
  return (
    <>
       <nav className="navbar navbar-expand-lg bg-body-tertiary mb-3">
      <div className="container-fluid">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" href="/lab26/mongo">Mongo</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="/lab26/mysql">Mysql</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" href="/lab26/postgre">Postgresql</Link>
        </li>
    
      </ul>
    </div>
</nav>
      {children}
    </>
  )
}

export default layoutlab26
