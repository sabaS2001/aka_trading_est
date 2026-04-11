import "bootstrap";
import style from './footer.module.scss';


function Footer() {
    return (
        <footer className="row align-items-center mx-0 py-4 mt-2 border-top" id={style.footer}>
            <div className="col-md-4">
                <img src={"../assets/images/logos/akalogo2.png"} alt="Aka Trading Est Logo" id={style.logo}/>
            </div>
            <div className="col-md-4 text-center">
                <p className="fw-normal">Copyrights © 2026 AKA Trading Est.</p>
            </div>
            <div className="col-md-4">
                <ul className="nav justify-content-end">
                    <li className="nav-item">
                        <a href="https://www.facebook.com/AkaTrading/" className="nav-link px-2 text-body-secondary">
                            <img src={"../assets/images/icons/facebook.png"} width="20"/>
                        </a>
                    </li>
                    <li className="nav-item"><a href="https://www.instagram.com/aka_trading_jordan/"
                        className="nav-link px-2 text-body-secondary">
                        <img src={"../assets/images/icons/instagram.png"} width="20"/>
                    </a>
                    </li>
                </ul>
            </div>
        </footer>

    );
}

export default Footer;