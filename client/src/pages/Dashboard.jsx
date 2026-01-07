import { useState, useCallback, useMemo } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Redirect } from 'wouter';
import Sidebar from '@/components/layout/Sidebar';
import MobileNavigation from '@/components/layout/MobileNavigation';
import Dashboard from '@/components/dashboard/Dashboard';
import { Menu } from 'lucide-react';

export default function DashboardPage() {
    const { user, isLoading } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = useCallback(() => {
        setSidebarOpen(!sidebarOpen);
    }, [sidebarOpen]);

    if (isLoading) {
        return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
    }

    if (!user) {
        return <Redirect to="/login" />;
    }

    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Sidebar */}
            <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

            {/* Mobile Header */}
            <div className="md:hidden bg-white shadow-sm px-4 py-3 flex items-center justify-between">
                <div className="flex items-center">
                    <svg className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 3H4C3.44772 3 3 3.44772 3 4V9C3 9.55228 3.44772 10 4 10H9C9.55228 10 10 9.55228 10 9V4C10 3.44772 9.55228 3 9 3Z" fill="currentColor" />
                        <path d="M9 14H4C3.44772 14 3 14.4477 3 15V20C3 20.5523 3.44772 21 4 21H9C9.55228 21 10 20.5523 10 20V15C10 14.4477 9.55228 14 9 14Z" fill="currentColor" />
                        <path d="M15 14H20C20.5523 14 21 14.4477 21 15V20C21 20.5523 20.5523 21 20 21H15C14.4477 21 14 20.5523 14 20V15C14 14.4477 14.4477 14 15 14Z" fill="currentColor" />
                        <path d="M19.0711 5.49999L20.4853 4.08578C20.8758 3.69525 20.8758 3.06209 20.4853 2.67157C20.0948 2.28104 19.4616 2.28104 19.0711 2.67157L17.6569 4.08578C17.2664 4.4763 17.2664 5.10947 17.6569 5.49999C18.0474 5.89052 18.6806 5.89052 19.0711 5.49999Z" fill="currentColor" />
                        <path d="M13.4142 7.75731L16.2426 4.92889C16.6332 4.53837 16.6332 3.9052 16.2426 3.51468C15.8521 3.12415 15.219 3.12415 14.8284 3.51468L12 6.34309C11.6095 6.73362 11.6095 7.36678 12 7.75731C12.3905 8.14783 13.0237 8.14783 13.4142 7.75731Z" fill="currentColor" />
                    </svg>
                    <h1 className="ml-2 text-lg font-bold text-dark">RemoteMatch</h1>
                </div>
                <button className="text-neutral" onClick={toggleSidebar}>
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Dashboard />
                </div>
            </main>

            {/* Mobile Navigation */}
            <MobileNavigation />
        </div>
    );
}
