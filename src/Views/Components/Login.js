
import React, { useState } from "react";
import { Loginstyle } from "../../Styles/Loginstyle";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleLogin() {

    if (email === "" || password === "") {
      alert("Please fill in all fields.");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser === null) {
      alert("Please create an account first.");
      return;
    }

    if (
      email.trim() === savedUser.email &&
      password === savedUser.password
    ) {
      navigate("/Overviewpage");
    }
    else {
      alert("Invalid email or password.");
    }
  }

  return (
    <div style={Loginstyle.body}>
      <div style={Loginstyle.container}>

        <h2 style={Loginstyle.welcome}>
          Welcome Back
        </h2>

        <p style={Loginstyle.para}>
          Sign in to continue to your dashboard
        </p>

        <div style={Loginstyle.email}>
          <label htmlFor="input1" style={Loginstyle.label1}>
            Email Address:
          </label>

          <input
            type="email"
            id="input1"
            style={Loginstyle.inputbx1}
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={Loginstyle.password}>

          <label htmlFor="input2" style={Loginstyle.label1}>
            Password:
          </label>

          <input
            type="password"
            id="input2"
            style={Loginstyle.inputbx1}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <p style={Loginstyle.para1}>
            Password must be at least 6 characters long.
          </p>

          <div style={Loginstyle.para2}>

            <label>
              <input type="checkbox" />
              Remember me for 30 days
            </label>

            <p style={Loginstyle.forgot}>
              Forgot password?
            </p>

          </div>

          <button
            type="submit"
            style={Loginstyle.btn}
            onClick={handleLogin}
          >
            Sign in
          </button>

          <p id="para2">
            New to WebTech Practice?{" "}

            <Link
              to="/signup"
              style={Loginstyle.create}
            >
              Create an account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
