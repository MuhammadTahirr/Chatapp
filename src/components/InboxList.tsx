import { Search, ChevronDown, Lock, Square, MoreHorizontal } from 'lucide-react';
import clsx from 'clsx';
import { formatDistanceToNow } from 'date-fns';

const CONVERSATIONS = [
  { id: 1, name: 'Nathan Hale', message: 'I\'d like to report ongoing noise disturbance...', time: new Date(Date.now() - 1000 * 60 * 60), unread: true, avatar: 'https://i.pravatar.cc/150?u=nathan' },
  { id: 2, name: 'Xavier Ross, Julian Price', message: 'You\'d like to report ongoing noise disturb...', time: new Date(Date.now() - 1000 * 60 * 60 * 24), unread: false, avatars: ['https://i.pravatar.cc/150?u=xavier', 'https://i.pravatar.cc/150?u=julian'] },
  { id: 3, name: 'Dominic Scott', message: 'There have been several instances of str...', time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), unread: true, avatar: 'https://i.pravatar.cc/150?u=dominic' },
  { id: 4, name: 'Scarlett Harris', message: 'I have noticed an increase in litter aroun...', time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), unread: false, avatar: 'https://i.pravatar.cc/150?u=scarlett' },
  { id: 5, name: 'Sebastian Cruz', message: 'The streetlights in my area are not functi...', time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), unread: false, avatar: 'https://i.pravatar.cc/150?u=sebastian' },
  { id: 6, name: 'James Brennan', message: 'Our recycling bins are often overfilled, and...', time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), unread: false, avatar: 'https://i.pravatar.cc/150?u=james' },
  { id: 7, name: 'Ella White', message: 'There\'s a pothole on Main Street that has b...', time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14), unread: false, avatar: 'https://i.pravatar.cc/150?u=ella' },
  { id: 8, name: 'Olivia Johnson', message: 'I\'d like to express my concern about the l...', time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14), unread: false, avatar: 'https://i.pravatar.cc/150?u=olivia' },
  { id: 9, name: 'Lily Martinez', message: 'The playground equipment in the local p...', time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 21), unread: false, avatar: 'https://i.pravatar.cc/150?u=lily' },
  { id: 10, name: 'Nora Lewis', message: 'We need more community events to foste...', time: new Date(Date.now() - 1000 * 60 * 60 * 24 * 21), unread: false, avatar: 'https://i.pravatar.cc/150?u=nora' },
];

export const InboxList = () => {
  return (
    <div className="w-80 flex flex-col h-full border-r border-koela-border bg-white">
      <div className="p-4 space-y-4 border-b border-koela-border">
        <div className="flex items-center space-x-2">
            <button className="p-2 border border-koela-border rounded-md text-koela-muted hover:bg-koela-gray/50 transition-colors">
                <Square size={16} />
            </button>
            <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-koela-muted" />
                <input 
                    type="text" 
                    placeholder="Search for anything" 
                    className="w-full pl-9 pr-3 py-1.5 text-sm bg-koela-gray border border-koela-border rounded-md focus:outline-none focus:ring-1 focus:ring-koela-blue" 
                />
            </div>
            <div className="text-xs text-koela-muted font-mono border border-koela-border px-1.5 py-0.5 rounded bg-koela-gray">⌘K</div>
        </div>

        <div className="flex items-center space-x-2 mt-2">
            <div className="relative flex-1">
                <Search size={14} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-koela-muted" />
                <input 
                    type="text" 
                    placeholder="Search by title, user, descr..." 
                    className="w-full pl-8 pr-3 py-1.5 text-sm border-b border-koela-border focus:outline-none focus:border-koela-blue" 
                />
            </div>
            <button className="flex items-center justify-between bg-black text-white px-3 py-1.5 rounded-md text-sm font-medium w-24">
                Inbox
                <ChevronDown size={14} />
            </button>
        </div>

        <div className="flex items-center space-x-4 text-sm mt-3 pt-1 relative">
            <button className="text-koela-text font-semibold relative after:content-[''] after:absolute after:bottom-[-9px] after:left-0 after:w-full after:h-0.5 after:bg-black">All</button>
            <button className="text-koela-muted hover:text-koela-text transition-colors">Accepted</button>
            <button className="text-koela-muted hover:text-koela-text transition-colors">Denied</button>
            <button className="text-koela-muted hover:text-koela-text transition-colors flex items-center">Archived <ChevronDown size={14} className="ml-1" /></button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex items-center justify-between p-3 border-b border-koela-border hover:bg-koela-gray transition-colors group relative cursor-pointer group">
            <div className="opacity-0 group-hover:opacity-100 absolute top-1/2 -translate-y-1/2 right-4 flex items-center space-x-2 bg-white/90 backdrop-blur pb-1 pt-1 pl-2 rounded shadow-sm z-10 transition-opacity">
               <button className="p-1 text-koela-muted hover:text-koela-text"><Lock size={14}/></button>
               <button className="p-1 text-koela-muted hover:text-koela-text"><Square size={14}/></button>
               <button className="p-1 text-koela-muted hover:text-koela-text"><MoreHorizontal size={14}/></button>
            </div>
            {/* The active selected user */}
            <div className="flex items-start w-full relative z-0">
                <div className="relative flex-shrink-0 mt-1">
                    <img src={CONVERSATIONS[0].avatar} alt={CONVERSATIONS[0].name} className="w-10 h-10 rounded-full" />
                    {CONVERSATIONS[0].unread && <span className="absolute bottom-0 right-0 w-3 h-3 bg-koela-orange border-2 border-white rounded-full"></span>}
                </div>
                <div className="ml-3 flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-koela-text truncate pr-2">{CONVERSATIONS[0].name}</p>
                        <span className="text-xs text-koela-muted whitespace-nowrap">1d</span>
                    </div>
                    <p className="text-sm text-koela-muted mt-0.5 line-clamp-2 pr-4 leading-snug break-words">
                        {CONVERSATIONS[0].message}
                    </p>
                </div>
             </div>
        </div>

        {CONVERSATIONS.slice(1).map((conv) => (
            <div key={conv.id} className="flex items-start p-3 border-b border-koela-border hover:bg-koela-gray/50 transition-colors cursor-pointer group relative">
                 <div className="opacity-0 group-hover:opacity-100 absolute top-1/2 -translate-y-1/2 right-4 flex items-center space-x-2 bg-white/90 backdrop-blur pb-1 pt-1 pl-2 rounded shadow-sm z-10 transition-opacity">
                    <button className="p-1 text-koela-muted hover:text-koela-text"><Lock size={14}/></button>
                    <button className="p-1 text-koela-muted hover:text-koela-text"><Square size={14}/></button>
                    <button className="p-1 text-koela-muted hover:text-koela-text"><MoreHorizontal size={14}/></button>
                 </div>
                <div className="relative flex-shrink-0 mt-1">
                    {conv.avatars ? (
                        <div className="w-10 h-10 relative">
                             <img src={conv.avatars[1]} className="w-7 h-7 rounded-full absolute bottom-0 right-0 border-2 border-white" />
                             <img src={conv.avatars[0]} className="w-7 h-7 rounded-full absolute top-0 left-0 border-2 border-white" />
                        </div>
                    ) : (
                        <img src={conv.avatar} alt={conv.name} className="w-10 h-10 rounded-full object-cover" />
                    )}
                    {conv.unread && <span className="absolute bottom-0 right-0 w-3 h-3 bg-koela-orange border-2 border-white rounded-full text-[10px] leading-none text-white flex items-center justify-center font-bold"></span>}
                </div>
                <div className="ml-3 flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                        <p className={clsx("text-sm truncate pr-2", conv.unread ? "font-semibold text-koela-text" : "font-medium text-koela-text")}>{conv.name}</p>
                        <span className="text-xs text-koela-muted">{formatTimeDisplay(conv.time, conv.id)}</span>
                    </div>
                    <p className={clsx("text-sm mt-0.5 line-clamp-1 pr-4", conv.unread ? "text-koela-text" : "text-koela-muted")}>
                        {conv.message}
                    </p>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

// Minimal mock time formatting to match image style
const formatTimeDisplay = (date: Date, id: number) => {
    if (id === 2) return '1d';
    if (id === 3) return '3d';
    if (id === 4) return '5d';
    if (id === 5) return '1w';
    if (id === 6) return '1w';
    if (id === 7) return '2w';
    if (id === 8) return '2w';
    if (id === 9) return '3w';
    if (id === 10) return '3w';
    return '4w';
}
