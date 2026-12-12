import React from 'react'
import Link from 'next/link'
function layout({children}: {children: React.ReactNode}) {
  return (
    <> 
      <div className='container'>
      <div className='row'>
         <div className='col'>
                 <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
      <ul className="navbar-nav">
        <Link className="navbar-brand" href="/lab21">Home</Link>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" href="/lab21/about">About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="/lab21/contact">Contact</Link>
        </li>
      </ul>
    </div>
</nav>
         </div>
      </div>

      <div className='row'>
            <div className='col'>
                {children}
            </div>
      </div>

     <div className='row'>
        <div className='col'>
             <h6 className='text-center bg-dark text-white'>All Rights Reserved words.</h6>
        </div>
     </div>
</div>
    </>
  )
}

export default layout
