import React from 'react'
import presonalData from '../data/presonalData';

const Introdcution = () => {
  return (
    <div className="container col-xxl-8 px-4 py-5">
    <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
      
      <div className="col-10 col-sm-8 col-lg-6">
        <img 
          src={presonalData.image} 
          className="d-block mx-lg-auto img-fluid" 
          alt="Bootstrap Themes" 
          width="700" 
          height="500" 
          loading="lazy" />
      </div>

      <div className="col-lg-6">
        <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
          {presonalData.name}
        </h1>

        <p className="lead">
          {presonalData.introduction}
        </p>

        <div className="d-grid gap-2 d-md-flex justify-content-md-start">
          <button type="button" className="btn btn-primary btn-lg px-4 me-md-2">
            Contact
          </button>

        </div>
      </div>

    </div>
  </div>
    // <div>
    //   {presonalData.introduction}
    //   <img src={presonalData.image} alt="Profile" />
    // </div>
  )
}

export default Introdcution