
import React from 'react';
import { TimelineEvent, Status } from '../types';
import { Check, Clock, User, MessageSquare } from 'lucide-react';

interface TimelineProps {
  events: TimelineEvent[];
}

export const ComplaintTimeline: React.FC<TimelineProps> = ({ events }) => {
  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  };

  const getStatusIcon = (status: Status) => {
    switch (status) {
      case 'Completed':
      case 'Resolved':
        return <Check size={14} />;
      case 'Pending':
      case 'In Progress':
        return <Clock size={14} />;
      default:
        return <Clock size={14} />;
    }
  };

  return (
    <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-white/10">
      {events.map((event, index) => (
        <div key={event.id} className="relative">
          {/* Dot */}
          <div className={`absolute -left-[29px] top-1.5 w-6 h-6 rounded-full border-2 border-surface flex items-center justify-center z-10 
            ${index === events.length - 1 ? 'bg-primaryAccent text-bgMain' : 'bg-white/10 text-tertiary'}
          `}>
            {getStatusIcon(event.status)}
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-4">
              <span className={`text-sm font-semibold ${index === events.length - 1 ? 'text-primaryAccent' : 'text-primary'}`}>
                {event.status}
              </span>
              <span className="text-xs text-tertiary">{formatTime(event.date)}</span>
            </div>
            
            <div className="flex items-center gap-4 mt-1 text-xs text-secondary">
              <div className="flex items-center gap-1">
                <User size={12} className="text-tertiary" />
                <span>By {event.updatedBy}</span>
              </div>
            </div>

            {event.note && (
              <div className="mt-2 p-3 rounded-lg bg-white/5 border border-white/5 text-sm text-secondary flex gap-3">
                <MessageSquare size={14} className="mt-1 shrink-0 text-tertiary" />
                <p>{event.note}</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
