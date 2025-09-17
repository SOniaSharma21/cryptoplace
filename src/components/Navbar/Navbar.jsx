import React, { useContext } from 'react';
import "./Navbar.css";
import logocy from "../../assests/logocy.png";
import arrow from "../../assests/arrow.png";
import { CoinContext } from '../../context/coincontext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { setcurrency, currency } = useContext(CoinContext);

  const currencyHandler = (event) => {
    switch (event.target.value) {
      case "usd":
        setcurrency({ name: "usd", symbol: "$" });
        break;
      case "eur":
        setcurrency({ name: "eur", symbol: "€" });
        break;
      case "inr":
        setcurrency({ name: "inr", symbol: "₹" });
        break;
      default:
        setcurrency({ name: "usd", symbol: "$" });
        break;
    }
  };

  return (
    <div className="navbar">
      <Link to={'/'}>
      <img src={logocy} alt="Logo" className="logo" /></Link>
      <ul>
        <Link to>Home</Link>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>
      <div className="nav-right">
        {/* 🛠️ Added onChange and default value */}
        <select onChange={currencyHandler} value={currency.name}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="inr">INR</option>
        </select>
        <button> Sign Up Now <img src={arrow} alt="Arrow" /> </button>
      </div>
    </div>
  );
};

export default Navbar;
