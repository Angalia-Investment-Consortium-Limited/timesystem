import { format } from "date-fns";
import { Activity as ActivityType } from "../../types/activity";
import { 
  CheckCircle, Clock, XCircle, AlertCircle, 
  FileText, MessageSquare, Plus, Activity as ActivityIcon 
} from "lucide-react";

interface TimelineProps {
  activities: ActivityType[];
}

export const Timeline = ({ activities }: TimelineProps) => {
  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="h-4 w-4" />;
      case 'MessageSquare': return <MessageSquare className="h-4 w-4" />;
      case 'CheckCircle': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'XCircle': return <XCircle className="h-4 w-4 text-red-500" />;
      case 'Clock': return <Clock className="h-4 w-4 text-amber-500" />;
      case 'AlertCircle': return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case 'Plus': return <Plus className="h-4 w-4 text-blue-500" />;
      default: return <ActivityIcon className="h-4 w-4 text-slate-400" />;
    }
  };

  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-lg border border-slate-100 border-dashed">
        <ActivityIcon className="h-8 w-8 mx-auto mb-3 text-slate-300" />
        <p>No recent activity found.</p>
      </div>
    );
  }

  const sortedActivities = [...activities].sort((a, b) => {
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {sortedActivities.map((activity, activityIdx) => (
          <li key={activity.id || activityIdx}>
            <div className="relative pb-8">
              {activityIdx !== sortedActivities.length - 1 ? (
                <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-200" aria-hidden="true" />
              ) : null}
              <div className="relative flex space-x-3">
                <div>
                  <span className="h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center ring-8 ring-white">
                    {getIcon(activity.icon)}
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                  <div>
                    <p className="text-sm text-slate-500">
                      {activity.description}{' '}
                      {activity.userName && (
                        <span className="font-medium text-slate-900">by {activity.userName}</span>
                      )}
                    </p>
                  </div>
                  <div className="whitespace-nowrap text-right text-sm text-slate-500">
                    <time dateTime={activity.timestamp}>
                      {format(new Date(activity.timestamp), 'MMM d, yyyy HH:mm')}
                    </time>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
