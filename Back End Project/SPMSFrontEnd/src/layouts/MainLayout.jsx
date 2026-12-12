import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import TopNavbar from '../components/TopNavbar'

const MainLayout = () => {
  return (
    <div
      className='d-flex'
      style={{ minHeight: '100vh', backgroundColor: 'transparent' }}
    >

      <Sidebar />

      <div className='flex-grow-1 d-flex flex-column' style={{ minWidth: 0 }}>
        <TopNavbar />

        <main className='p-4 flex-grow-1 overflow-auto'>
          <div
            className='p-4'
            style={{ background: 'transparent', minHeight: '100vh' }}
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default MainLayout
