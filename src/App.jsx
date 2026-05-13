import Topbar from "./componants/Topbar";
import Sidebar from "./componants/Sidebar";
import Transactions from "./componants/Transactions";
import Statscard from "./componants/Statscard";
import Pricechart from "./componants/Pricechart";
import MarketTable from "./componants/MarketTable";
import Bitcoin_icon from "./assets/Bitcoin icon.png";
import Etherium_icon from "./assets/Etherium icon.png";
import Litecoin_icon from "./assets/Litecoin icon.png";
import Cardana_icon from "./assets/Cardana icon.png";

export default function App() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6">
        <Topbar />

        {/* Stat Cards + Chart */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          <div className="grid grid-cols-2 gap-6">
            <Statscard
            icon={Bitcoin_icon}
            name="Bitcoin"
            symbol="BTC"
            price="$40,291"
            change="+0.25%"
            positive
          />

          <Statscard
            icon={Etherium_icon}
            name="Ethereum"
            symbol="ETH"
            price="$18,291"
            change="+0.25%"
            positive
          />

          <Statscard
            icon={Litecoin_icon}
            name="Litecoin"
            symbol="LTC"
            price="$8,291"
            change="+0.25%"
            positive
          />

          <Statscard
            icon={Cardana_icon}
            name="Cardano"
            symbol="ADA"
            price="$3,291"
            change="-2.05%"
            positive={false}
          />
          </div>
          

          {/* BTC Chart */}
          <div className="bg-white p-5 rounded-2xl shadow h-full min-h-[160px]">
            <Pricechart />
          </div>

        </div>

        {/* Market + Transactions */}
        <div className=" flex gap-6 mt-6">
          <div className="flex-1 w-100"><MarketTable /></div>
          <div className="flex-none w-100"><Transactions /></div>
        </div>

      </main>
    </div>
  );
}
