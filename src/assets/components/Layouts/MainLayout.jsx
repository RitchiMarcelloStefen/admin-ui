import React, { useContext } from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import Icon from "../Elements/Icon";
import {NavLink} from "react-router-dom";
import { ThemeContext } from "../../../context/themeContext.jsx";
import { AuthContext } from "../../../context/authContext.jsx";
import { logoutService } from "../../../services/authService.jsx";

function MainLayout(props) {
  const { children } = props;

  const themes = [
  { name: "theme-green", bgcolor: "bg-[#299D91]", color: "#299D91" },
  { name: "theme-blue", bgcolor: "bg-[#1E90FF]", color: "#1E90FF" },
  { name: "theme-purple", bgcolor: "bg-[#6A5ACD]", color: "#6A5ACD" },
  { name: "theme-pink", bgcolor: "bg-[#DB7093]", color: "#DB7093" },
  { name: "theme-brown", bgcolor: "bg-[#8B4513]", color: "#8B4513" },
];

const { theme, setTheme } = useContext(ThemeContext);
  
const menu = [
    { id: 1, name: "Overview", icon: <Icon.Overview />, link: "/" },
    { id: 2, name: "Balances", icon: <Icon.Balance />, link: "/balance" },
    { id: 3, name: "Transaction", icon: <Icon.Transaction />, link: "/transaction", },
    { id: 4, name: "Bills", icon: <Icon.Bill />, link: "/bill" },
    { id: 5, name: "Expenses", icon: <Icon.Expense />, link: "/expense" },
    { id: 6, name: "Goals", icon: <Icon.Goal />, link: "/goal" },
    { id: 7, name: "Settings", icon: <Icon.Setting />, link: "/setting" },
  ];

  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await logoutService();
      logout();
    } catch (err) {
      console.error(err);
      if (err.status === 401) {
        logout();
      }
    }
  };

  const displayName = user?.name || user?.username || "User";

  return (
    <>
	    <div className={`flex min-h-screen ${theme.name}`}>
			<aside className="bg-defaultBlack w-28 sm:w-64 text-special-bg2
            flex flex-col justify-between px-7 py-12"
            >
            <div>
			<div className="mb-10">
             <Logo variant="secondary" />
            </div>
									<nav>
              {menu.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.link}
                  className={({ isActive }) =>
                    `flex px-4 py-3 rounded-md hover:text-white hover:font-bold hover:scale-105 ${
                      isActive
                        ? "bg-primary text-white font-bold"
                        : "hover:bg-special-bg3"
                    }`
                  }
                >
                  <div className="mx-auto sm:mx-0">{item.icon}</div>
                  <div className="ms-3 hidden sm:block">{item.name}</div>
                </NavLink>
              ))}
            </nav>
		</div>

              					<div>
            Themes
            <div className="flex flex-col sm:flex-row gap-2 items-center">
              {themes.map((t) => (
                <button
                  type="button"
                  key={t.name}
                  aria-label={`Use ${t.name.replace("theme-", "")} theme`}
                  aria-pressed={theme.name === t.name}
                  className={`${t.bgcolor} w-6 h-6 rounded-md cursor-pointer mb-2 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                  onClick={() => setTheme(t)}
                />
              ))}
            </div>
          </div>

		<div>
      <div onClick={handleLogout} className="cursor-pointer">
				<div className="flex bg-special-bg3 text-white px-4 py-3 rounded-md">
                <div className="mx-auto sm:mx-0 text-primary"><Icon.Logout /></div>
                <div className="ms-3 hidden sm:block">Logout</div>
              </div>
              </div>
            <div className="border my-10 border-b-special-bg"></div>
									<div className="flex justify-between items-center">
              <div>Avatar</div>
              <div className="hidden sm:block">
                <div>{displayName}</div>
                <br />
                View Profile
              </div>
              <div className="hidden sm:block"><Icon.Detail /></div>
            </div>
		</div>
            </aside>
			<div className="bg-special-mainBg flex-1 flex flex-col">
            <header className="border border-b border-gray-05 px-6 py-7 flex justify-between items-center">
                <div className="flex items-center">
                <div className="font-bold text-2xl me-6">{displayName}</div>
			    <div className="text-gray-03 flex">
            <Icon.ChevronRight size={20} />
            <span>May 19, 2023</span>
            </div> 
                </div>
			    <div className="flex items-center gap-4 sm:gap-6">
                <button
                  type="button"
                  aria-label="Notifications"
                  className="text-gray-01 hover:text-primary transition-colors"
                >
                  <NotificationsIcon className="text-primary scale-110" />
                </button>
                <div className="relative w-52 sm:w-64">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-02 pointer-events-none" />
                  <Input
                    type="search"
                    placeholder="Search"
                    aria-label="Search"
                    backgroundColor="bg-white"
                    border="border-gray-05"
                    className="w-full py-3 pl-11 pr-4 text-sm rounded-lg border border-gray-05 bg-white text-gray-01 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
            </div>
            </header>
			<main className="flex-1 px-6 py-4">{children}</main>
            </div>
		</div>
    </>
  );
}

export default MainLayout;