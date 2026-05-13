import green_arrow from "../assets/green arrow.png";
import orange_arrow from "../assets/orange arrow.png";

const tx = [
  { name: "Ethereum", type: "Received", amount: "$24,102", date: "Today, 16:30", icon: green_arrow },
  { name: "Bitcoin", type: "Buy", amount: "$4,157", date: "Today, 12:15", icon: orange_arrow },
  { name: "Bitcoin", type: "Buy", amount: "$64,784", date: "friday, 14:20", icon: orange_arrow },
  { name: "Litecoin", type: "Buy", amount: "$14,265", date: "24 Mar, 09:45",  icon: orange_arrow},
];

export default function Transactions() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="font-semibold mb-4">Transactions</h2>

      <ul className="space-y-4">
        {tx.map((t, i) => (
          <li
            key={i}
            className="flex justify-between items-center"
          >
            <div>
              <div className="grid-rows-1 flex items-center gap-2">
                <img src={t.icon} alt={t.name} className="w-8 h-8" />
               <div> <p className="font-medium">{t.name}</p>
                <p className="text-sm text-gray-500">{t.type}</p>
               </div>
                </div>
            </div>
            <div>
            <p className="font-semibold">{t.amount}</p>
            <p className="text-sm text-gray-500">{t.date}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
