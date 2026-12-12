import React from 'react'
import Link from 'next/link'
function layout({ children }: { children: React.ReactNode }) {
  return (
    <>
       <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
      <ul className="navbar-nav">
        <Link className="navbar-brand" href="/lab20">Home</Link>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" href="/lab20/about">About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="/lab20/contact">Contact</Link>
        </li>
      </ul>
    </div>
</nav>
     {children}
    </>
  )
}

export default layout
