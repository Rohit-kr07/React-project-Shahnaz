
import React, { useState } from "react";
import { Securityboxstyle } from "../../../Styles/Securityboxstyle";
import Threebox from "./Threebox";

const Securitybox = () => {

    // State for password fields
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Clear all password fields
    const handleClear = () => {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
    };

    // Update password function
    const handleUpdate = () => {
        const savedUser = JSON.parse(localStorage.getItem("user"));

        // Check all fields
        if (!currentPassword || !newPassword || !confirmPassword) {
            alert("Please fill all fields");
            return;
        }

        // Check user account
        if (!savedUser) {
            alert("User account not found");
            return;
        }

        // Check current password
        if (currentPassword !== savedUser.password) {
            alert("Current password is incorrect");
            return;
        }

        // Check minimum password length
        if (newPassword.length < 6) {
            alert("New password must be at least 6 characters");
            return;
        }

        // Check confirm password
        if (newPassword !== confirmPassword) {
            alert("New password and confirm password do not match");
            return;
        }

        // Check old and new password
        if (currentPassword === newPassword) {
            alert("New password must be different from current password");
            return;
        }

        // Save updated password
        savedUser.password = newPassword;
        localStorage.setItem("user", JSON.stringify(savedUser));

        alert("Password updated successfully!");

        // Clear fields after successful update
        handleClear();
    };

    return (
        <div style={Securityboxstyle.mainbox}>
            <div style={Securityboxstyle.box1}>

                {/* Security Heading */}
                <h3 style={Securityboxstyle.heading}>
                    Security Settings
                </h3>

                <h4 style={Securityboxstyle.text}>
                    <i
                        className="fa-solid fa-shield-halved"
                        style={{ color: "#4ECDC4", marginRight: "8px" }}
                    ></i>
                    Security Settings
                </h4>

                <p style={Securityboxstyle.text}>
                    Keep your account secure by using a strong password and changing it regularly.
                </p>

                {/* Password Input Fields */}
                <div style={Securityboxstyle.box2}>

                    <div>
                        <label style={Securityboxstyle.lbl} htmlFor="Pass">
                            Current password
                        </label>
                        <br />
                        <input
                            style={Securityboxstyle.inpbx}
                            type="password"
                            placeholder="Enter current password"
                            id="Pass"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                        />
                    </div>

                    <div>
                        <label style={Securityboxstyle.lbl} htmlFor="Newpass">
                            Change password
                        </label>
                        <br />
                        <input
                            style={Securityboxstyle.inpbx}
                            type="password"
                            placeholder="Enter new password"
                            id="Newpass"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                    </div>

                </div>

                {/* Confirm New Password */}
                <label style={Securityboxstyle.lbl} htmlFor="confirm">
                    Confirm New password
                </label>
                <br />

                <input
                    style={Securityboxstyle.inpbx1}
                    type="password"
                    placeholder="Confirm new password"
                    id="confirm"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {/* Clear and Update Buttons */}
                <div style={Securityboxstyle.btn}>

                    <button
                        style={Securityboxstyle.btn2}
                        type="button"
                        onClick={handleClear}
                    >
                        Clear
                    </button>

                    <button
                        style={Securityboxstyle.btn3}
                        type="button"
                        onClick={handleUpdate}
                    >
                        Update password
                    </button>

                </div>

                <hr
                    style={{
                        width: "780px",
                        border: "1px solid #4ECDC4"
                    }}
                />

                {/* Security Information */}
                <h4 style={Securityboxstyle.text}>
                    <i
                        className="fa-solid fa-shield-halved"
                        style={{ color: "#4ECDC4", marginRight: "8px" }}
                    ></i>
                    Security Information
                </h4>

                {/* Three Security Information Boxes */}
                <div style={Securityboxstyle.boxes}>

                    <Threebox
                        heading="Account Created"
                        description="21/07/2025"
                    />

                    <Threebox
                        heading="Last password change"
                        description="21/07/2025"
                    />

                    <Threebox
                        heading="Account security"
                        description="Password protected"
                    />

                </div>

            </div>
        </div>
    );
};

export default Securitybox;
