import React from 'react'
import Link from 'next/link'
function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
         <nav className="navbar navbar-expand-lg bg-body-tertiary mb-3">
      <div className="container-fluid">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" href="/lab22/dashborad">Admin</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="/lab22/login">Login</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="/lab22/profile">profile</Link>
        </li>
      </ul>
    </div>
</nav>
      {children}
    </div>
  )
}

export default layout
