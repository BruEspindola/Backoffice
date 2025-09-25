import React, { type JSX } from "react";
import Swal from "sweetalert2";
import api from "../services/api";
import { getToken, logout } from "../services/auth";
import { FiLogOut } from "react-icons/fi";
import { RxDashboard } from "react-icons/rx";
import { FaWineBottle } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { BiSolidWine } from "react-icons/bi";


type RenderItemListProps = {
  Icon: JSX.Element;
  text: string;
  link: string;
};

const RenderItemList: React.FC<RenderItemListProps> = ({ Icon, text, link }) => (
  <a
    href={link}
    className="relative flex items-center w-full h-12 justify-center rounded hover:bg-gray-100 group"
  >
    <div className="flex-shrink-0">{Icon}</div>

    <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 whitespace-nowrap bg-white text-gray-800 px-3 py-1 rounded-full shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none z-50">
      {text}
    </span>
  </a>
);

const itens = [
  { icon: <RxDashboard size={20} />, text: "Dashboard", link: "/admin" },
  { icon: <FaWineBottle size={20} />, text: "Produtos", link: "/admin/products" },
  { icon: <FaRegUser size={20} />, text: "Usuários", link: "/admin/user" },
];

async function confirmExit() {
  const result = await Swal.fire({
    title: "Deseja sair do sistema?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sim, sair",
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
  });

  if (result.isConfirmed) {
    try {
      const res = await api.get("/api/user/destroytoken", {
        headers: { token: getToken() || "" },
      });
      if (res.status === 200) {
        logout();
        window.location.href = "/";
      } else {
        Swal.fire("Ooops!", "Não foi possível sair", "error");
      }
    } catch {
      Swal.fire("Ooops!", "Não foi possível sair", "error");
    }
  }
}

const Sidebar: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 h-full w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-2">
      <div className="relative flex justify-center w-full mb-6 group">
        <BiSolidWine size={24} className="text-bittersweet-900" />
        <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 whitespace-nowrap bg-white text-gray-800 px-3 py-1 rounded-full shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none z-50">
          EnoPair
        </span>
      </div>

      <nav className="flex flex-col w-full items-center space-y-2">
        {itens.map((item) => (
          <RenderItemList
            key={item.text}
            Icon={item.icon}
            text={item.text}
            link={item.link}
          />
        ))}
      </nav>

      <div className="mt-auto w-full flex flex-col items-center">
        <button
          onClick={confirmExit}
          className="relative flex items-center justify-center w-full h-12 rounded hover:bg-gray-100 group"
        >
          <FiLogOut size={20} />
          <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 whitespace-nowrap bg-white text-gray-800 px-3 py-1 rounded-full shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none z-50">
            Sair
          </span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;