
import React, { useState } from "react";
import { Profileboxstyle } from "../../../Styles/Profileboxstyle";

const Profilebox = () => {

    const [fullname, setFullname] = useState("");
    const [dob, setDob] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [street, setStreet] = useState("");
    const [pincode, setPincode] = useState("");
    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");
    const [github, setGithub] = useState("");

    const handleSave = (e) => {
        e.preventDefault();

        const fullnamepattern = /^[a-zA-Z]+(?:\s[a-zA-Z]+)*$/;

        if (!fullnamepattern.test(fullname)) {
            alert("Enter valid name");
            return;
        }

        if (dob === "") {
            alert("Enter your date of birth");
            return;
        }

        const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailpattern.test(email)) {
            alert("Enter valid email address");
            return;
        }

        const phonenopattern = /^\d{10}$/;

        if (!phonenopattern.test(phone)) {
            alert("Enter 10 digit phone number");
            return;
        }

        const streetpattern = /^[a-zA-Z0-9\s,.'-]{3,}$/;

        if (!streetpattern.test(street)) {
            alert("Enter your correct address");
            return;
        }

        const pincodepattern = /^[1-9][0-9]{5}$/;

        if (!pincodepattern.test(pincode)) {
            alert("Enter 6 digit pincode");
            return;
        }

        const citypattern = /^[a-zA-Z]+(?:[\s-][a-zA-Z]+)*$/;

        if (!citypattern.test(city)) {
            alert("Enter your city");
            return;
        }

        const countrypattern = /^[A-Z][a-zA-Z\s,.'-]{1,59}$/;

        if (!countrypattern.test(country)) {
            alert("Enter your country name");
            return;
        }

        const githubpattern = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?)\/?$/i;

        if (!githubpattern.test(github)) {
            alert("Enter your valid github profile");
            return;
        }

        const user1 = {
            fullname: fullname,
            dateofbirthh: dob,
            email: email,
            phonenumber: phone,
            streetaddress: street,
            pincode: pincode,
            city: city,
            country: country,
            githubbb: github
        };

        localStorage.setItem("user", JSON.stringify(user1));

        // Update name and email in sidebar
        window.dispatchEvent(new Event("storage"));

        console.log(user1);

        alert("Profile settings changed successfully!");

        handleCancel();
    };

    const handleCancel = () => {
        setFullname("");
        setDob("");
        setEmail("");
        setPhone("");
        setStreet("");
        setPincode("");
        setCity("");
        setCountry("");
        setGithub("");
    };

    return (

        <form
            style={Profileboxstyle.mainbox}
            onSubmit={handleSave}
            noValidate
        >

            <div style={Profileboxstyle.box1}>

                <h3 style={Profileboxstyle.heading}>
                    Profile Settings
                </h3>

                <h4 style={Profileboxstyle.text}>
                    Profile Information
                </h4>

                <div style={Profileboxstyle.box2}>

                    <div>
                        <label style={Profileboxstyle.lbl} htmlFor="NAME">
                            Full Name
                        </label>
                        <br />

                        <input
                            style={Profileboxstyle.inpbx}
                            type="text"
                            placeholder="Demo User"
                            id="NAME"
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                        />
                    </div>

                    <div>
                        <label style={Profileboxstyle.lbl} htmlFor="DOB">
                            Date of Birth
                        </label>
                        <br />

                        <input
                            style={Profileboxstyle.inpbx}
                            type="date"
                            id="DOB"
                            value={dob}
                            onChange={(e) => setDob(e.target.value)}
                        />
                    </div>

                </div>

                <div style={Profileboxstyle.box3}>

                    <div id="email">
                        <label
                            htmlFor="e-mail"
                            style={Profileboxstyle.lbl}
                        >
                            Email Address
                        </label>
                        <br />

                        <input
                            type="email"
                            style={Profileboxstyle.inpbx}
                            placeholder="demo@gmail.com"
                            required
                            id="e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div id="phone">
                        <label
                            htmlFor="phnum"
                            style={Profileboxstyle.lbl}
                        >
                            Phone Number
                        </label>
                        <br />

                        <input
                            type="tel"
                            style={Profileboxstyle.inpbx}
                            placeholder="Enter your phone number"
                            id="phnum"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                </div>

                <p style={Profileboxstyle.text}>
                    Address Information
                </p>

                <label htmlFor="add" style={Profileboxstyle.street}>
                    Street Address
                </label>
                <br />

                <input
                    type="text"
                    style={Profileboxstyle.inpbx1}
                    placeholder="Enter your complete address"
                    id="add"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                />

                <div style={Profileboxstyle.box3}>

                    <div>
                        <label style={Profileboxstyle.lbl} htmlFor="pin">
                            Pin code
                        </label>
                        <br />

                        <input
                            style={Profileboxstyle.inpbx}
                            type="text"
                            placeholder="Enter your pin code"
                            id="pin"
                            value={pincode}
                            onChange={(e) => setPincode(e.target.value)}
                        />
                    </div>

                    <div>
                        <label style={Profileboxstyle.lbl} htmlFor="city">
                            City
                        </label>
                        <br />

                        <input
                            style={Profileboxstyle.inpbx}
                            type="text"
                            placeholder="Enter your city"
                            id="city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />
                    </div>

                </div>

                <div style={Profileboxstyle.box3}>

                    <div id="cntry">
                        <label
                            htmlFor="country"
                            style={Profileboxstyle.lbl}
                        >
                            Country
                        </label>
                        <br />

                        <input
                            type="text"
                            style={Profileboxstyle.inpbx}
                            placeholder="Enter your country"
                            id="country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                        />
                    </div>

                    <div id="git">
                        <label
                            htmlFor="GitHub"
                            style={Profileboxstyle.lbl}
                        >
                            GitHub Profile
                        </label>
                        <br />

                        <input
                            type="url"
                            id="GitHub"
                            placeholder="https://github.com/username"
                            style={Profileboxstyle.inpbx}
                            value={github}
                            onChange={(e) => setGithub(e.target.value)}
                        />
                    </div>

                </div>

                <div style={Profileboxstyle.btn}>

                    <button
                        type="button"
                        style={Profileboxstyle.btn2}
                        onClick={handleCancel}
                    >
                        Cancel Changes
                    </button>

                    <button
                        type="submit"
                        style={Profileboxstyle.btn3}
                    >
                        Save Changes
                    </button>

                </div>

            </div>

        </form>
    );
};

export default Profilebox;
