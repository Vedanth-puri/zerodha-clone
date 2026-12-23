import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Menu = () => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} alt="Logo" />

      <div className="menus">
        <ul>
          <li>
            <NavLink to="/" end style={{ textDecoration: "none" }}>
              {({ isActive }) => (
                <p className={isActive ? activeMenuClass : menuClass}>
                  Dashboard
                </p>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/orders" style={{ textDecoration: "none" }}>
              {({ isActive }) => (
                <p className={isActive ? activeMenuClass : menuClass}>
                  Orders
                </p>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/holdings" style={{ textDecoration: "none" }}>
              {({ isActive }) => (
                <p className={isActive ? activeMenuClass : menuClass}>
                  Holdings
                </p>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/positions" style={{ textDecoration: "none" }}>
              {({ isActive }) => (
                <p className={isActive ? activeMenuClass : menuClass}>
                  Positions
                </p>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/funds" style={{ textDecoration: "none" }}>
              {({ isActive }) => (
                <p className={isActive ? activeMenuClass : menuClass}>
                  Funds
                </p>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/apps" style={{ textDecoration: "none" }}>
              {({ isActive }) => (
                <p className={isActive ? activeMenuClass : menuClass}>
                  Apps
                </p>
              )}
            </NavLink>
          </li>
        </ul>

        <hr />

        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;