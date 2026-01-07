import { useCallback, useMemo } from 'react';
import { useLocation, Link } from 'wouter';
import { Home, Briefcase, Calendar, User } from 'lucide-react';

const NAV_ITEMS = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/jobs', icon: Briefcase, label: 'Jobs' },
    { href: '/interviews', icon: Calendar, label: 'Interviews' },
    { href: '/profile', icon: User, label: 'Profile' },
];

export default function MobileNavigation() {
    const [location] = useLocation();

    const isActive = useCallback((path) => location === path, [location]);

    return (
        <nav
            className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50"
            aria-label="Mobile navigation"
        >
            <div className="flex justify-around items-center p-3">
                {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
                    const active = isActive(href);

                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`flex flex-col items-center transition-colors ${active ? 'text-primary' : 'text-neutral'
                                }`}
                            aria-current={active ? 'page' : undefined}
                        >
                            <Icon className="h-6 w-6" />
                            <span className="text-xs mt-1">{label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
