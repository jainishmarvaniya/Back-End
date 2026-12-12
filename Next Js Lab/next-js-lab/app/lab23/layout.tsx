import React from 'react'

function layoutlab23({children}:{children:React.ReactNode}) {
  return (
    <>
            <nav>
                <ul>
                    <li><a href="/lab23">Home</a></li>
                    <li><a href="lab23/api/users">Get All Users</a></li>
                </ul>
            </nav>
            {children}
    </>
  )
}

export default layoutlab23
