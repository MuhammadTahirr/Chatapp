import { Flag, Lock, MoreHorizontal, Paperclip, Image as ImageIcon, Smile, Type } from 'lucide-react';
import clsx from 'clsx';

export const ChatArea = () => {
  return (
    <div className="flex-1 flex flex-col h-full bg-white relative">
      <div className="flex items-center justify-between px-6 py-4 border-b border-koela-border">
        <div className="flex items-center group relative">
            <div className="relative">
                <img src="https://i.pravatar.cc/150?u=nathan" alt="Nathan Hale" className="w-8 h-8 rounded-full" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div className="ml-3">
                <span className="font-semibold text-koela-text">Nathan Hale</span>
                <span className="text-koela-muted text-sm ml-2 font-normal">(nathanhale@koalaui.com)</span>
            </div>
        </div>
        
        <div className="flex items-center space-x-3">
            <button className="p-2 text-koela-muted hover:text-koela-text hover:bg-koela-gray rounded-md transition-colors relative group">
                <Flag size={18} />
                 {/* Tooltip mockup */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white border border-koela-border shadow-sm px-3 py-1.5 rounded text-xs text-koela-text whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                    Report user
                </div>
            </button>
            <button className="p-2 text-koela-muted hover:text-koela-text hover:bg-koela-gray rounded-md transition-colors">
                <Lock size={18} />
            </button>
            <button className="p-2 text-koela-muted hover:text-koela-text hover:bg-koela-gray rounded-md transition-colors">
                <MoreHorizontal size={18} />
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <ChatMessage 
            sender="Nathan Hale" 
            time="14:59" 
            avatar="https://i.pravatar.cc/150?u=nathan"
            message="There you go :)" 
            isSelf={false}
        />
        
        <div className="relative flex justify-start pl-11">
            <div className="bg-koela-gray border border-koela-border rounded-xl p-3 inline-block relative max-w-[85%]">
                <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Dashboard Screenshot" className="rounded-lg shadow-sm border border-koela-border w-[600px] object-cover" />
                <div className="absolute -bottom-3 -left-3 flex space-x-1">
                    <div className="bg-white border border-koela-border rounded-full p-1 shadow-sm text-sm w-7 h-7 flex items-center justify-center">🔥</div>
                    <div className="bg-white border border-koela-border rounded-full p-1 shadow-sm text-sm w-7 h-7 flex items-center justify-center">❤️</div>
                </div>
            </div>
        </div>

        <ChatMessage 
            sender="Isaac Reed" 
            time="14:59" 
            avatar="https://i.pravatar.cc/150?u=isaac"
            message="Woah 🤩 , this looks slick! Did you design it yourself?" 
            isSelf={true}
        />

        <ChatMessage 
            sender="Nathan Hale" 
            time="14:59" 
            avatar="https://i.pravatar.cc/150?u=nathan"
            message="Yep, spent all weekend on Figma 💻. Still pretty rough though." 
            isSelf={false}
        />

        <ChatMessage 
            sender="Isaac Reed" 
            time="14:59" 
            avatar="https://i.pravatar.cc/150?u=isaac"
            message="Really impressive for a first draft! Love the color palette 🎨" 
            isSelf={true}
        />

        <ChatMessage 
            sender="Nathan Hale" 
            time="14:59" 
            avatar="https://i.pravatar.cc/150?u=nathan"
            message="Thanks! 🙏 Wasn't sure about the navigation layout though. Does it feel intuitive?" 
            isSelf={false}
        />

        <ChatMessage 
            sender="Isaac Reed" 
            time="14:59" 
            avatar="https://i.pravatar.cc/150?u=isaac"
            message="Mostly, yeah, but the profile button isn't obvious 🤔. Maybe try something simpler?" 
            isSelf={true}
        />
        <div className="h-4"></div>
      </div>

      <div className="p-6 pt-0 mt-auto bg-white border-t border-transparent z-10">
        <div className="border border-koela-border rounded-xl bg-white shadow-sm overflow-hidden flex items-end relative focus-within:ring-1 focus-within:ring-koela-blue focus-within:border-koela-blue transition-shadow">
            <textarea 
                placeholder="Write anything here.." 
                className="w-full flex-1 min-h-[56px] p-4 text-sm resize-none focus:outline-none placeholder:text-gray-400 bg-transparent py-4 leading-normal"
                rows={1}
            />
            <div className="flex items-center space-x-3 p-3 text-koela-muted">
                <button className="hover:text-koela-text transition-colors"><Paperclip size={18} /></button>
                <button className="hover:text-koela-text transition-colors relative group">
                    <ImageIcon size={18} />
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white border border-koela-border shadow-sm px-3 py-1.5 rounded text-xs text-koela-text whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                        Add image
                    </div>
                </button>
                <button className="hover:text-koela-text transition-colors"><Smile size={18} /></button>
                <button className="hover:text-koela-text transition-colors ml-4 mr-1 opacity-60"><Type size={18} /></button>
            </div>
        </div>
      </div>
    </div>
  );
};

export const ChatMessage = ({ sender, time, avatar, message, isSelf }: any) => { 
    return ( 
        <div className={clsx('flex flex-col', isSelf ? 'items-end' : 'items-start')}> 
            <div className={clsx('flex items-center space-x-2 text-xs text-koela-muted mb-1', isSelf && 'flex-row-reverse space-x-reverse')}> 
                <span>{sender}</span> 
                <span>{time}</span> 
            </div> 
            <div className={clsx('flex items-end space-x-2 max-w-[85%]', isSelf && 'flex-row-reverse space-x-reverse')}> 
                <div className='relative flex-shrink-0'> 
                    <img src={avatar} alt={sender} className='w-8 h-8 rounded-full' /> 
                    {!isSelf && <span className='absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full'></span>} 
                </div> 
                <div className={clsx('px-4 py-2.5 relative', isSelf ? 'bg-koela-blue text-white rounded-2xl rounded-br-sm' : 'bg-koela-gray border border-koela-border text-koela-text rounded-2xl rounded-bl-sm')}> 
                    <p className='text-sm leading-relaxed'>{message}</p> 
                </div> 
            </div> 
        </div> 
    ); 
};
