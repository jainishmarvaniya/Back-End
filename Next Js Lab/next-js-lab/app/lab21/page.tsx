import React from 'react'
import Image from 'next/image'
// import globe from '../../../public/globe.svg'
function homepage() {
  return (
    <>    
         <h1 className='text-center text-success mb-3 mt-3'>Home Page</h1>

         <h1 className='text-center text-primary'>Products</h1>
          
          <div className='container'>
            <div className='row mb-3'>
                <div className='col-md-4'>
                        <div className="card" style={{width: "18em"}}>
                    <Image src="/globe.svg" className="card-img-top" alt="..." width={50} height={50} />
                    <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                   </div>
                   </div>
                </div>

                <div className='col-md-4'>
                        <div className="card" style={{width: "18rem"}}>
                    <Image src="/next.svg" className="card-img-top" alt="..." width={300} height={200} />
                    <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                   </div>
                   </div>
                </div>

                <div className='col-md-4'>
                        <div className="card" style={{width: "18rem"}}>
                    <Image src="/next.svg" className="card-img-top" alt="..." width={300} height={200} />
                    <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                   </div>
                   </div>
                </div>
            </div>
          </div>
    </>
  )
}

export default homepage
