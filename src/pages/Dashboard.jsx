import { useContext, useState } from "react";
import UserContext from "../contexts/UserContext";

const Dashboard = () => {
  const { user, setUser, theme, setTheme } = useContext(UserContext);
  const [newName, setNewName] = useState(user?.name || "Alex Johnson");

  const handleNameChange = (e) => {
    e.preventDefault();
    if (newName.trim()) {
      setUser({ ...user, name: newName });
    }
  };

  const isLight = theme === "light";

  return (
    <div
      className={`min-h-screen w-full flex flex-col pb-20 md:pb-10 transition-colors duration-300 ${
        isLight ? "bg-slate-50 text-slate-900" : "bg-slate-900 text-slate-50"
      }`}
    >
      <main className="grow max-w-6xl w-full mx-auto px-4 md:px-10 py-6 md:py-10">
        {/* Título Principal */}
        <div className="mb-6 md:mb-8">
          <h1
            className={`text-2xl md:text-3xl font-bold tracking-tight ${isLight ? "text-slate-900" : "text-white"}`}
          >
            Welcome back, {user?.name?.split(" ")[0] || "Alex"}
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Manage your account settings and preferences here.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
          <section
            className={`rounded-xl border p-5 md:p-6 shadow-sm transition-all ${
              isLight
                ? "bg-white border-slate-200/60"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-base ${
                  isLight
                    ? "bg-indigo-50 text-[#4F46E5]"
                    : "bg-indigo-500/10 text-indigo-400"
                }`}
              >
                👤
              </div>
              <h2 className="text-base font-bold">Profile Settings</h2>
            </div>

            <form onSubmit={handleNameChange} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className={`w-full rounded-lg border p-2.5 text-sm focus:outline-none focus:border-indigo-500 ${
                    isLight
                      ? "bg-white border-slate-200 text-slate-800"
                      : "bg-slate-900 border-slate-700 text-white"
                  }`}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user?.email || "alex.johnson@example.com"}
                  disabled
                  className={`w-full rounded-lg border p-2.5 text-sm cursor-not-allowed ${
                    isLight
                      ? "bg-slate-50 border-slate-100 text-slate-400"
                      : "bg-slate-900/50 border-slate-800 text-slate-500"
                  }`}
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#4F46E5] text-white rounded-lg px-5 py-2 text-sm font-semibold shadow-sm hover:bg-indigo-500 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </section>

          <section
            className={`rounded-xl border p-5 md:p-6 shadow-sm transition-all ${
              isLight
                ? "bg-white border-slate-200/60"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-base ${
                  isLight
                    ? "bg-indigo-50 text-[#4F46E5]"
                    : "bg-indigo-500/10 text-indigo-400"
                }`}
              >
                ⚙️
              </div>
              <h2 className="text-base font-bold">App Preferences</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">Appearance</p>
                  <p className="text-xs text-slate-400 hidden sm:block">
                    Switch between light and dark themes
                  </p>
                </div>
                <div
                  className={`flex rounded-lg p-1 border text-xs font-medium ${
                    isLight
                      ? "bg-slate-100 border-slate-200"
                      : "bg-slate-900 border-slate-700"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setTheme("light")}
                    className={`px-3 py-1 rounded-md flex items-center gap-1 ${isLight ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400"}`}
                  >
                    ☀️ Light
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    className={`px-3 py-1 rounded-md flex items-center gap-1 ${!isLight ? "bg-indigo-600 text-white shadow-sm" : "text-slate-400"}`}
                  >
                    🌙 Dark
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700/60 pt-3">
                <div>
                  <p className="text-sm font-semibold">Email Notifications</p>
                  <p className="text-xs text-slate-400 hidden sm:block">
                    Receive weekly analytics reports
                  </p>
                </div>
                <div className="h-5 w-9 rounded-full bg-[#4F46E5] p-0.5 flex justify-end items-center cursor-pointer">
                  <div className="h-4 w-4 rounded-full bg-white shadow-sm"></div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700/60 pt-3">
                <div>
                  <p className="text-sm font-semibold">
                    Two-Factor Authentication
                  </p>
                  <p className="text-xs text-slate-400 hidden sm:block">
                    Secure your account with 2FA
                  </p>
                </div>
                <button
                  type="button"
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 hover:bg-slate-100"
                      : "bg-slate-900 border-slate-700 text-slate-300"
                  }`}
                >
                  Enable
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Billing */}
          <div
            className={`flex items-center gap-4 rounded-xl border p-4 shadow-sm cursor-pointer hover:scale-[1.01] transition-transform ${
              isLight
                ? "bg-white border-slate-200/60"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div
              className={`rounded-lg p-2.5 text-lg ${isLight ? "bg-slate-100" : "bg-slate-900"}`}
            >
              📷
            </div>
            <div>
              <h3 className="text-sm font-bold">Billing</h3>
              <p className="text-xs text-slate-400">Invoices and plans</p>
            </div>
          </div>

          <div
            className={`flex items-center gap-4 rounded-xl border p-4 shadow-sm cursor-pointer hover:scale-[1.01] transition-transform ${
              isLight
                ? "bg-white border-slate-200/60"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div
              className={`rounded-lg p-2.5 text-lg ${isLight ? "bg-slate-100" : "bg-slate-900"}`}
            >
              💠
            </div>
            <div>
              <h3 className="text-sm font-bold">API Keys</h3>
              <p className="text-xs text-slate-400">Manage integrations</p>
            </div>
          </div>

          <div
            className={`flex items-center gap-4 rounded-xl border p-4 shadow-sm cursor-pointer hover:scale-[1.01] transition-transform ${
              isLight
                ? "bg-white border-slate-200/60"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div
              className={`rounded-lg p-2.5 text-lg ${isLight ? "bg-slate-100" : "bg-slate-900"}`}
            >
              👥
            </div>
            <div>
              <h3 className="text-sm font-bold">Team</h3>
              <p className="text-xs text-slate-400">Manage members</p>
            </div>
          </div>
        </div>
      </main>

      <nav
        className={`fixed bottom-0 left-0 right-0 border-t py-2 px-6 flex justify-between items-center z-50 md:hidden ${
          isLight
            ? "bg-white border-slate-200 text-slate-500"
            : "bg-slate-950 border-slate-800 text-slate-400"
        }`}
      >
        <button className="flex flex-col items-center gap-0.5 text-[#4F46E5]">
          <span className="text-lg">📊</span>
          <span className="text-[10px] font-bold">Dashboard</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 hover:text-indigo-500">
          <span className="text-lg">📈</span>
          <span className="text-[10px] font-medium">Analytics</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 hover:text-indigo-500">
          <span className="text-lg">⚙️</span>
          <span className="text-[10px] font-medium">Settings</span>
        </button>
        <button className="flex flex-col items-center gap-0.5 hover:text-indigo-500">
          <span className="text-lg">👤</span>
          <span className="text-[10px] font-medium">Account</span>
        </button>
      </nav>
    </div>
  );
};

export default Dashboard;
