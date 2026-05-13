import eth_mini_icon from "../assets/eth mini icon.png";
import bit_mini_icon from "../assets/bit mini icon.png";
import lit_mini_icon from "../assets/lit mini icon.png";
import card_mini_icon from "../assets/card mini icon.png";
import Ethgraph from "../assets/Ethgraph.png";
import bitgraph from "../assets/bitgraph.png";
import litgraph from "../assets/litgraph.png";
import cardgraph from "../assets/cardgraph.png";

const data = [
  { name: "Ethereum", price: "39,786 USD", currency: "ETH/USDT", change: "+4.02%", icon: eth_mini_icon, graph: Ethgraph },
  { name: "Bitcoin", price: "21,786 USD", currency: "ETH/USDT",change: "+4.02%", icon: bit_mini_icon, graph: bitgraph },
  { name: "Litecoin", price: "9,786 USD", currency: "ITC/USDT",change: "-4.02%", icon: lit_mini_icon, graph: litgraph },
  { name: "Cardano", price: "4,786 USD", currency: "ADA/USDT",change: "+0.02%", icon: card_mini_icon, graph: cardgraph },
];

export default function MarketTable() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="font-semibold mb-4">Live Market</h2>

      <table className="w-full">

        <tbody>
          {data.map((coin) => (
            <tr key={coin.name} >
              <td>
             <img src={coin.icon} alt={coin.name} className="w-10 h-10 inline-block" />   
             </td>  
              
              <td className="py-4 px-2">
               <div className="font-semibold">{coin.name}</div><div className="text-gray-400">{coin.currency}</div></td>
              <td
                className={`${
                  coin.change.includes("-")
                    ? "text-red-500"
                    : "text-green-500"
                }`}
              >
                <p className="text-gray-400">Change</p>{coin.change}
              </td>
              <td><p className="text-gray-400">price</p><div className="font-semibold">{coin.price}</div></td>
               <td><img src={coin.graph} alt={coin.name} className="w-25 h-8"/></td> 
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
