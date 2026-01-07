import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowUp, TrendingUp, CheckCircle, Calendar, User } from 'lucide-react';
import StatCard from './StatCard';
import SkillsRadarChart from './SkillsRadarChart';
import JobCompatibilityChart from './JobCompatibilityChart';
import RemoteReadinessGauge from './RemoteReadinessGauge';
import JobCard from '../jobs/JobCard';
import UpcomingInterviewList from '../interviews/UpcomingInterviewList';
import { useAuth } from '@/hooks/useAuth';

export default function Dashboard() {
    const { user } = useAuth();

    const { data: userData } = useQuery({
        queryKey: [`/api/users/${user?.id}`],
        enabled: !!user,
    });

    const { data: matchesData } = useQuery({
        queryKey: [`/api/users/${user?.id}/matches`],
        enabled: !!user,
    });

    const { data: applicationsData } = useQuery({
        queryKey: [`/api/users/${user?.id}/applications`],
        enabled: !!user,
    });

    const { data: interviewsData } = useQuery({
        queryKey: [`/api/users/${user?.id}/interviews`],
        enabled: !!user,
    });

    const stats = useMemo(() => [
        {
            title: "Job Matches",
            value: matchesData?.length || 0,
            change: "+12%",
            changeText: "from last week",
            isPositive: true,
            icon: <TrendingUp className="h-6 w-6 text-primary" />,
            bgColor: "bg-blue-100"
        },
        {
            title: "Applications",
            value: applicationsData?.length || 0,
            change: "+3",
            changeText: "from last week",
            isPositive: true,
            icon: <CheckCircle className="h-6 w-6 text-secondary" />,
            bgColor: "bg-green-100"
        },
        {
            title: "Interviews",
            value: interviewsData?.length || 0,
            change: "+1",
            changeText: "from last week",
            isPositive: true,
            icon: <Calendar className="h-6 w-6 text-accent" />,
            bgColor: "bg-purple-100"
        },
        {
            title: "Profile Completion",
            value: userData?.profileCompletionPct || 0,
            suffix: "%",
            showProgressBar: true,
            icon: <User className="h-6 w-6 text-warning" />,
            bgColor: "bg-yellow-100"
        }
    ], [matchesData, applicationsData, interviewsData, userData]);

    const topMatches = useMemo(() =>
        matchesData?.slice(0, 3) || [],
        [matchesData]
    );

    return (
        <div>
            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-dark">
                    Welcome back, {user?.firstName || 'User'}!
                </h1>
                <p className="text-neutral mt-1">Your AI-powered job matching dashboard</p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            {/* AI Match Insights */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-10">
                <h2 className="text-lg font-semibold text-dark mb-4">AI Match Insights</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="col-span-1">
                        <h3 className="text-md font-medium text-dark mb-3">Your Top Skills</h3>
                        <SkillsRadarChart skills={userData?.skills || []} />
                    </div>

                    <div className="col-span-1">
                        <h3 className="text-md font-medium text-dark mb-3">Job Role Compatibility</h3>
                        <JobCompatibilityChart />
                    </div>

                    <div className="col-span-1">
                        <h3 className="text-md font-medium text-dark mb-3">Remote Work Readiness</h3>
                        <RemoteReadinessGauge readiness={userData?.remoteReadinessPct || 0} />
                    </div>
                </div>
            </div>

            {/* Recommended Jobs */}
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold text-dark">AI-Recommended Jobs</h2>
                    <a
                        href="/jobs"
                        className="text-primary hover:text-blue-700 text-sm font-medium transition-colors"
                    >
                        View all matches →
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {topMatches.map((match) => (
                        <JobCard
                            key={match.id}
                            job={match.job}
                            company={match.company}
                            matchPercentage={match.matchPercentage}
                        />
                    ))}
                </div>
            </div>

            {/* Upcoming Interviews */}
            <div className="mt-10">
                <h2 className="text-lg font-semibold text-dark mb-6">Upcoming Interviews</h2>
                <UpcomingInterviewList interviews={interviewsData || []} />
            </div>
        </div>
    );
}
