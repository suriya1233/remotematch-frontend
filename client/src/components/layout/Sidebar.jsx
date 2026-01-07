import { useMemo, useCallback } from 'react';
import { Link, useLocation } from 'wouter';
import {
    LayoutDashboard,
    Briefcase,
    ClipboardList,
    Calendar,
    User,
    Settings,
    LogOut
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const NAVIGATION_ITEMS = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Job Matches', href: '/jobs', icon: Briefcase },
    { name: 'My Applications', href: '/applications', icon: ClipboardList },
    { name: 'Interviews', href: '/interviews', icon: Calendar },
    { name: 'My Profile', href: '/profile', icon: User },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar({ isOpen = true, onToggle }) {
    const [location] = useLocation();
    const { user, logout } = useAuth();

    const isActive = useCallback((path) => location === path, [location]);

    const userInitials = useMemo(() => {
        if (!user) return '';
        return `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`;
    }, [user]);

    if (!user) return null;

    return (
        <aside className={`bg-white shadow-lg md:w-64 md:flex-shrink-0 ${isOpen ? 'md:block' : 'hidden'}`}>
            <div className="p-4 flex flex-col h-full">
                <div className="flex items-center mb-8">
                    <svg
                        className="h-8 w-8 text-primary"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        <path d="M9 3H4C3.44772 3 3 3.44772 3 4V9C3 9.55228 3.44772 10 4 10H9C9.55228 10 10 9.55228 10 9V4C10 3.44772 9.55228 3 9 3Z" fill="currentColor" />
                        <path d="M9 14H4C3.44772 14 3 14.4477 3 15V20C3 20.5523 3.44772 21 4 21H9C9.55228 21 10 20.5523 10 20V15C10 14.4477 9.55228 14 9 14Z" fill="currentColor" />
                        <path d="M15 14H20C20.5523 14 21 14.4477 21 15V20C21 20.5523 20.5523 21 20 21H15C14.4477 21 14 20.5523 14 20V15C14 14.4477 14.4477 14 15 14Z" fill="currentColor" />
                        <path d="M19.0711 5.49999L20.4853 4.08578C20.8758 3.69525 20.8758 3.06209 20.4853 2.67157C20.0948 2.28104 19.4616 2.28104 19.0711 2.67157L17.6569 4.08578C17.2664 4.4763 17.2664 5.10947 17.6569 5.49999C18.0474 5.89052 18.6806 5.89052 19.0711 5.49999Z" fill="currentColor" />
                        <path d="M13.4142 7.75731L16.2426 4.92889C16.6332 4.53837 16.6332 3.9052 16.2426 3.51468C15.8521 3.12415 15.219 3.12415 14.8284 3.51468L12 6.34309C11.6095 6.73362 11.6095 7.36678 12 7.75731C12.3905 8.14783 13.0237 8.14783 13.4142 7.75731Z" fill="currentColor" />
                    </svg>
                    <h1 className="ml-2 text-xl font-bold text-dark">RemoteMatch</h1>
                </div>

                <nav className="space-y-1 flex-1" aria-label="Main navigation">
                    {NAVIGATION_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center px-4 py-3 rounded-lg font-medium transition-colors ${active
                                        ? 'text-primary bg-blue-50'
                                        : 'text-neutral hover:bg-gray-50'
                                    }`}
                                aria-current={active ? 'page' : undefined}
                            >
                                <Icon className="h-5 w-5 mr-3" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center px-4 py-3">
                        <div
                            className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center font-medium"
                            aria-label={`${user.firstName} ${user.lastName}`}
                        >
                            {userInitials}
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-dark">
                                {user.firstName} {user.lastName}
                            </p>
                            <p className="text-xs text-neutral">{user.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="mt-2 flex items-center px-4 py-3 text-neutral hover:bg-gray-50 rounded-lg font-medium w-full transition-colors"
                        aria-label="Sign out of your account"
                    >
                        <LogOut className="h-5 w-5 mr-3" />
                        Sign Out
                    </button>
                </div>
            </div>
        </aside>
    );
}
