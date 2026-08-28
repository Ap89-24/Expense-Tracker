import {
LuLayoutDashboard,
LuHandCoins,
LuWalletMinimal,
LuChartPie,
LuLogOut,
} from "react-icons/lu"


export const SIDE_MENU_DATA = [
    {
        id: "01",
        label: "Dashboard",
        icon: LuLayoutDashboard,
        path: "/dashboard",
    },
    {
        id: "02",
        label: "Income",
        icon: LuWalletMinimal,
        path: "/income",
    },
    {
        id: "03",
        label: "Expense",
        icon: LuHandCoins,
        path: "/expense",
    },
    {
        id: "04",
        label: "Budgets",
        icon: LuChartPie,
        path: "/budgets",
    },
    {
        id: "05",
        label: "Logout",
        icon: LuLogOut,
        path: "/login"
    }
]