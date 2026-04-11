import { Fragment } from "react";
import 'bootstrap';
import '../../pages/references/references.scss';
import referenceData from '../../../frontend/data/references.json';


function ReferenceItem() {
  return (
    <Fragment>
      {/* <!-- First Row --> */}
      <div className="row align-items-md-center scroll-section  mb-2" id="row">
        {/* The first row */}
        {
          referenceData.length <= 2 && referenceData.map((item: any) => (
            <div className="col-md-4" key={item.id}>
              <div className="h-auto bg-body-tertiary border rounded-3" id="box1">
                <img className="rounded-3" src={"../assets/images/others/cladding.jpg"} />
                <div className="p-5">
                  <h6>References</h6>
                  <h2>{item.title}</h2>
                  <hr className="featurette-divider w-80 mx-auto my-2 py-2" />
                  <p>{item.description}
                  </p>
                  <a className="text-black text-decoration-none" href={item.link} id="button">View More</a>
                </div>
              </div>
            </div>
          ))
        }
      </div>
      <div className="row align-items-md-center scroll-section" id="row">
        {/* The second row */}
        {
          referenceData.length >= 3 && referenceData.map((item: any) => (
            <div className="col-md-4 my-4" key={item.id}>
              <div className="h-auto bg-body-tertiary border rounded-3" id="box1" >
                <img className="rounded-3" src={"../assets/images/others/cladding.jpg"} />
                <div className="p-5">
                  <h6>References</h6>
                  <h2>{item.title}</h2>
                  <hr className="featurette-divider w-80 mx-auto my-2 py-2" />
                  <p>{item.description}
                  </p>
                  <a className="text-black text-decoration-none" href={item.link} id="button">View More</a>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </Fragment>
  )
}

export default ReferenceItem;