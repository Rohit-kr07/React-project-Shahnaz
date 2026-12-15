
import Rbutton from "./Rbutton";
import { Rbuttonstyle } from "../../../Styles/Rbuttonstyle";
import { Link } from "react-router-dom";
import { Headerstyle } from "../../../Styles/Headerstyle";

const Header = () => {

  const handleAboutClick = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleServicesClick = () => {
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div style={Rbuttonstyle.container}>
      <h3 style={Headerstyle.heading}>
        WebTech Practice
      </h3>

      <div style={Rbuttonstyle.box1}>

        <div onClick={handleAboutClick}>
          <Rbutton label="About" />
        </div>

        <div onClick={handleServicesClick}>
          <Rbutton label="Services" />
        </div>

        <Rbutton label="Theme" />

        <Link to="/login">
          <Rbutton label="Login" />
        </Link>

        <Link to="/signup">
          <Rbutton label="SignUp" filled />
        </Link>

      </div>
    </div>
  );
};

export default Header;
