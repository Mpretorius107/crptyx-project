import help from "../assets/help.png";
import notification from "../assets/notification.png";

export default function Topbar() {
  return (
    <div className="flex justify-between items-center">
      <input
        type="text"
        placeholder="Search type of keywords"
        className="border px-4 py-2 rounded-lg w-64"
      />

      <div className="flex items-center gap-4">
        <span><img src={help} className="w-5 h-5"/></span>
        <span><img src={notification} className="w-5 h-5"/></span>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-300 rounded-full" />
          <span className="font-medium"><div><p className="font-semibold text-sm">Maurice</p>
          <p className="text-gray-400 text-sm">maurice107@gmail.com</p></div></span>
        </div>
      </div>
    </div>
  );
}
