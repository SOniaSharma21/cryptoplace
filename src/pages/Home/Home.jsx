import React, { useContext, useEffect, useState } from 'react';
import './Home.css';
import { CoinContext } from '../../context/coincontext';

const Home = () => {
  const { allcoin, currency } = useContext(CoinContext);
  const [displaycoin, setdisplaycoin] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (input.trim() === '') {
      setdisplaycoin(allcoin);
    } else {
      setdisplaycoin(
        allcoin.filter((item) =>
          item.name.toLowerCase().includes(input.toLowerCase())
        )
      );
    }
  }, [input, allcoin]);

  return (
    <div className="Home">
      <div className="hero">
        <h1>
          Largest <br /> Crypto Marketplace
        </h1>
        <p>
          Welcome to the world's largest cryptocurrency marketplace. Sign up to
          explore more about cryptos.
        </p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Search crypto..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            
          />
          <button type="submit">Search</button>
        </form>
      </div>
      <div className="crypto_table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p>24hr Change</p>
          <p className="marketcap">Market Cap</p>
        </div>
        {displaycoin.slice(0, 10).map((item, index) => (
          <div className="table-layout" key={index}>
            <p>{item.market_cap_rank}</p>
            <div>
              <img src={item.image} alt={item.name} />
              <p>{`${item.name} - ${item.symbol.toUpperCase()}`}</p>
            </div>
            <p>{`${currency.symbol}${item.current_price.toLocaleString()}`}</p>
            <p>{item.price_change_percentage_24h.toFixed(2)}%</p>
            <p className="marketcap">
              {`${currency.symbol}${item.market_cap.toLocaleString()}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
