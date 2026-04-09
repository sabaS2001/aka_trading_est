import { Fragment, useEffect } from "react";
import ReferenceItem from "../../components/referenceItem/referenceItem";
import NavbarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import 'bootstrap';
import './references.scss';


function References() {

  useEffect(() => {
    return () => {
      document.title = 'References';
    };

  }, []);


  return (
    <Fragment>
      <NavbarDark />
      {/* <!-- Banner Section --> */}
      <div id='titleBanner' className="d-flex justify-content-center align-items-center mx-auto">
        <div className="text mt-5 pt-5">
          <h1 className="text-start">References</h1>
          <h5 className="text-center">Discover our portfolio of projects, showcasing our commitment to
            excellence and innovation in every build.</h5>
        </div>
        <svg viewBox="-10 -10 220 220" className="svg1">
          <circle className="big-circle" cx="100" cy="100" r="100"></circle>
          <circle className="small-circle" cx="100" cy="100" r="50"></circle>
        </svg>
      </div>
      {/* <!-- Our Work Section --> */}
      <section className="work">
        <svg viewBox="-10 -10 220 220" className="svg2">
          <circle className="big-circle" cx="100" cy="100" r="100"></circle>
          <circle className="small-circle" cx="100" cy="100" r="50"></circle>
        </svg>
        <div className="container-fluid" id="container">
          <ReferenceItem />
        </div>
      </section>
      {/* <!-- End of Our Work Section --> */}
      <Footer />
    </Fragment>
  );
}

export default References;