import {useState, useEffect} from "react";
import {useParams} from "react-router-dom"

export default function Price () {
  // Our api key from coinapi.io.
  const apiKey = "CG-PghGzKRV3GqbbbQJjWcXEPpd";
  // Grabbing the currency symbol from the URL Params.
  const params = useParams()
  const symbol = params.symbol
  // Using the other two variables to create our URL.
  const url = `https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=${symbol}&x_cg_demo_api_key=${apiKey}`;

  // State to hold the coin data.
  const [coin, setCoin] = useState("null");

  // useEffect to run getCoin when component mounts.
  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(url);
        const data = await response.json();
        setCoin(data);
      } catch(e) {
        console.error(e);
      }
    })();
  }, [url]);

  // loaded function for when data is fetched.
  const loaded = () => {
    return (
      <div>
        <h1>
          {coin.asset_id_base}/{coin.asset_id_quote}
        </h1>
        <h2>{coin.rate}</h2>
      </div>
    );
  };

  // Function for when data doesn't exist.
  const loading = () => {
    return <h1>Loading...</h1>;
  };

  // If coin has data, run the loaded function; otherwise, run loading.
  return coin && coin.rate ? loaded() : loading();
}