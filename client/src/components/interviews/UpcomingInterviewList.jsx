import { useMemo, useCallback } from 'react';
import { Link } from 'wouter';
import { format } from 'date-fns';
import { Briefcase, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export default function UpcomingInterviewList({ interviews = [] }) {
    const formatInterviewDate = useCallback((dateString) => {
        const date = new Date(dateString);
        const today = new Date().toDateString();
        const tomorrow = new Date(Date.now() + MILLISECONDS_PER_DAY).toDateString();

        if (today === date.toDateString()) {
            return 'Today';
        }

        if (tomorrow === date.toDateString()) {
            return 'Tomorrow';
        }

        return format(date, 'EEE, MMM d');
    }, []);

    const formatTimeRange = useCallback((dateString, durationMinutes) => {
        const startDate = new Date(dateString);
        const endDate = new Date(startDate.getTime() + durationMinutes * 60000);

        return `${format(startDate, 'h:mm a')} - ${format(endDate, 'h:mm a')}`;
    }, []);

    const isInterviewSoon = useCallback((dateString) => {
        return new Date(dateString).getTime() - Date.now() < MILLISECONDS_PER_DAY;
    }, []);

    const handleJoinCall = useCallback((meetingUrl) => {
        window.open(meetingUrl, '_blank', 'noopener,noreferrer');
    }, []);

    const hasInterviews = interviews && interviews.length > 0;
    const displayedInterviews = useMemo(() =>
        interviews.slice(0, 2),
        [interviews]
    );

    if (!hasInterviews) {
        return (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 text-center">
                    <Calendar className="h-12 w-12 text-neutral mx-auto mb-2" />
                    <h3 className="text-dark font-medium">No Upcoming Interviews</h3>
                    <p className="text-neutral text-sm mt-1">
                        When you apply and get interviews, they will appear here
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-200">
                {displayedInterviews.map((interview) => (
                    <div key={interview.id} className="p-6">
                        <div className="flex items-start md:items-center justify-between flex-col md:flex-row gap-4">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                    <Briefcase className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-dark font-medium">
                                        {interview.type} - {interview.job?.title}
                                    </h3>
                                    <p className="text-neutral text-sm">{interview.company?.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4 md:space-x-6">
                                <div className="text-right md:text-center">
                                    <p className="text-dark font-medium">
                                        {formatInterviewDate(interview.scheduledAt)}
                                    </p>
                                    <p className="text-neutral text-sm">
                                        {formatTimeRange(interview.scheduledAt, interview.duration)}
                                    </p>
                                </div>

                                {isInterviewSoon(interview.scheduledAt) ? (
                                    <Button
                                        className="bg-primary hover:bg-blue-700 text-white"
                                        onClick={() => handleJoinCall(interview.meetingUrl)}
                                        aria-label="Join video call"
                                    >
                                        Join Call
                                    </Button>
                                ) : (
                                    <Button
                                        variant="outline"
                                        className="bg-gray-100 hover:bg-gray-200 text-dark"
                                        aria-label="Prepare for interview"
                                    >
                                        Prepare
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-blue-50 p-4 text-center">
                <Link href="/interviews">
                    <button className="text-primary hover:text-blue-700 font-medium transition-colors">
                        View All Scheduled Interviews →
                    </button>
                </Link>
            </div>
        </div>
    );
}
