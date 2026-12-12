import React from 'react'

function adminlayout({ children }: { children: React.ReactNode }) {
  return (
    <> 
         <h1 className="text-center">Admin Dashboard Layout</h1>



      {children}
    </>
  )
}

export default adminlayout
