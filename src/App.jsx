import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-slate-950 transition-colors">

      <Sidebar />

      <div className="flex-1 min-w-0">

        <Navbar />

        <main className="p-6 text-gray-900 dark:text-white">

          <AppRoutes />

        </main>

      </div>

    </div>
  );
};

export default App;