import { Sidebar } from './Sidebar';
import { InboxList } from './InboxList';
import { ChatArea } from './ChatArea';
import { CustomerProfile } from './CustomerProfile';

export const Layout = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-white text-koela-text">
      <Sidebar />
      <InboxList />
      <div className="flex flex-1 flex-col transition-all duration-300">
          <ChatArea />
      </div>
      <CustomerProfile />
    </div>
  );
};
