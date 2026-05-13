export default function Statscard({
  icon,  
  name,
  symbol,
  price,
  change,
  positive,
}) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow">
        <img src={icon} alt={name} className="w-8 h-8" /> 
      <h3 className="text-gray-500 text-sm">
        {name} - {symbol}
      </h3>

      <p className="text-2xl font-bold mt-2">{price}</p>

      <p
        className={`text-sm mt-1 ${
          positive ? "text-green-500" : "text-red-500"
        }`}
      >
        {change}
      </p>
    </div>
  );
}
