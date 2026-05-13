import Logo from "../assets/Logo.png";

export default function Sidebar() {
  const links = [
    "Overview",
    "Chart",
    "Transactions",
    "Wallet",
    "Mail Box",
    "Setting",
    "Logout",
  ];

  return (
    <aside className="w-64 bg-white shadow-lg p-6 hidden md:block">
        <div className="flex flex-1 items-center mb-8 "> <img src={Logo} alt="CryptX Logo" className="w-8 h-5 " />  
      <h1 className="text-xl font-bold text-black ml-3 font-bold" >CryptX</h1>
</div>
       
      <ul className="space-y-4">
        {links.map((link) => (
          <li
            key={link}
            className="text-gray-600 hover:text-blue-600 cursor-pointer"
          >
            {link}
          </li>
        ))}
      </ul>
    </aside>
  );
}
