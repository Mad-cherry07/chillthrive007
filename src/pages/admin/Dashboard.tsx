import { useNavigate, Outlet, Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, ShoppingBag, Percent, BarChart3, LogOut, Calendar, ShieldCheck, Activity, Image as ImageIcon } from 'lucide-react';

const Dashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
    };

    const navItems = [
        { path: '/admin/dashboard', label: 'Services', icon: ShoppingBag },
        { path: '/admin/dashboard/combos', label: 'Combos & Offers', icon: Percent },
        { path: '/admin/dashboard/gallery', label: 'Gallery', icon: ImageIcon },
        { path: '/admin/dashboard/stats', label: 'Stats', icon: BarChart3 },
        { path: '/admin/dashboard/bookings', label: 'Bookings', icon: Calendar },
        { path: '/admin/dashboard/activity', label: 'Activity Log', icon: Activity },
        { path: '/admin/dashboard/admins', label: 'Admins', icon: ShieldCheck },
    ];

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-zinc-950 flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 hidden md:block">
                <div className="p-6">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-500 to-blue-500 bg-clip-text text-transparent">
                        Admin Panel
                    </h1>
                </div>
                <nav className="px-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.path
                                ? 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-800'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span>{item.label}</span>
                        </Link>
                    ))}
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 mt-8"
                        onClick={handleLogout}
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        Logout
                    </Button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 p-4 md:hidden">
                    <div className="flex justify-between items-center">
                        <h1 className="text-xl font-bold">Admin Panel</h1>
                        <Button variant="ghost" size="icon" onClick={handleLogout}>
                            <LogOut className="w-5 h-5" />
                        </Button>
                    </div>
                    <nav className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Admin navigation">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`whitespace-nowrap px-3 py-2 rounded-lg text-sm ${location.pathname === item.path ? 'bg-teal-50 text-teal-600' : 'bg-gray-100 text-gray-600'}`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </header>
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
