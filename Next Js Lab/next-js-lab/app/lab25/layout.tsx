import React from 'react'
import Link from "next/link";
function lab25layout({children}:{children: React.ReactNode}) {
  return (
    <>
      <div className="container">
          <div className="row">
              <div className="col-2 border border-dark">
                    Logo
              </div>
              <div className="col border border-dark">
                                    <nav className="navbar navbar-expand-lg bg-body-tertiary mb-3">
                    <div className="container-fluid">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                        <Link className="nav-link active" aria-current="page" href="/lab25/users">Get All Users</Link>
                        </li>
                        <li className="nav-item">
                        <Link className="nav-link active" aria-current="page" href="/lab25/users/`{$id}`">Get By id</Link>
                        </li>
                    </ul>
                    </div>
                </nav>
 
            </div>
          </div>
          
          <div className="row">
              <div className="col border border-dark">
                   {children}
              </div>
          </div>

          <div className="row">
              <div className="col border border-dark">
                     Footer
              </div>
          </div>
      </div>
    </>
  )
}
export default lab25layout
