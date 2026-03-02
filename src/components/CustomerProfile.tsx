import { Plus, HelpCircle, Settings, Mail, Phone, Calendar, User, MapPin, Building, Briefcase, ChevronRight, Activity } from 'lucide-react';

export const CustomerProfile = () => {
  return (
    <div className="w-80 flex-shrink-0 flex flex-col h-full border-l border-koela-border bg-white overflow-y-auto hidden lg:flex">
      <div className="flex items-center justify-between p-4 border-b border-koela-border">
          <div className="invisible">Space</div>
          <div className="flex items-center space-x-3">
              <button className="bg-koela-orange hover:bg-koela-orange/90 text-white text-sm font-medium px-4 py-1.5 rounded-md flex items-center transition-colors shadow-sm">
                  <Plus size={16} className="mr-1" /> Create <ChevronDownIcon size={14} className="ml-2" />
              </button>
              <button className="p-1.5 text-koela-muted hover:text-koela-text transition-colors"><HelpCircle size={18} /></button>
              <button className="p-1.5 text-koela-muted hover:text-koela-text transition-colors"><Settings size={18} /></button>
              <img src="https://i.pravatar.cc/150?u=current" alt="User" className="w-7 h-7 rounded-full ml-1" />
          </div>
      </div>

      <div className="p-6 flex-1 overflow-y-auto">
        <div className="flex items-start space-x-3 mb-6">
            <div className="relative">
                <img src="https://i.pravatar.cc/150?u=nathan" alt="Nathan Hale" className="w-12 h-12 rounded-full" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
                <h2 className="text-base font-semibold text-koela-text">Nathan Hale</h2>
                <p className="text-sm text-koela-muted flex items-center mt-0.5">
                    <Mail size={12} className="mr-1 opacity-70" /> nathanhale@koalaui.com
                </p>
            </div>
        </div>

        <div className="flex items-center space-x-2 mb-8">
            <button className="flex-1 bg-koela-orange hover:bg-koela-orange/90 text-white text-sm font-medium py-1.5 rounded-md flex items-center justify-center transition-colors shadow-sm">
                <Plus size={14} className="mr-1.5" /> Follow
            </button>
            <button className="flex-1 bg-white border border-koela-border hover:bg-koela-gray text-koela-text text-sm font-medium py-1.5 rounded-md flex items-center justify-center transition-colors shadow-sm">
                <Phone size={14} className="mr-1.5 text-koela-muted" /> Call
            </button>
            <button className="flex-1 bg-white border border-koela-border hover:bg-koela-gray text-koela-text text-sm font-medium py-1.5 rounded-md flex items-center justify-center transition-colors shadow-sm">
                <Mail size={14} className="mr-1.5 text-koela-muted" /> Message
            </button>
        </div>

        <Section title="About">
            <InfoRow icon={<Briefcase size={14} />} text="Customer Support" />
            <InfoRow icon={<MapPin size={14} />} text="Los Angeles, California" />
            <InfoRow icon={<Phone size={14} />} text="+1 123 456 789" />
            <InfoRow icon={<Calendar size={14} />} text={<span>Joined at: <span className="font-medium">03/11/2023</span></span>} />
        </Section>

        <hr className="border-koela-border my-6" />

        <Section title="Company">
            <InfoRow icon={<Building size={14} />} text={<span>Payroll checks: <span className="font-medium">43</span></span>} />
            <InfoRow icon={<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>} text={<span>Payroll: <span className="font-medium">$48,640 Annual</span></span>} />
            <InfoRow icon={<Activity size={14} />} text={<span>Active projects: <span className="font-medium">4</span></span>} />
        </Section>

        <hr className="border-koela-border my-6" />

        <Section title="Socials">
            <InfoRow icon={<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>} text="@nathanhale" />
            <InfoRow icon={<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>} text="@nathanhale" />
        </Section>

      </div>
    </div>
  );
};

const Section = ({ title, children }: any) => {
    return (
        <div>
            <h3 className="text-sm font-semibold text-koela-text mb-4">{title}</h3>
            <div className="space-y-3">
                {children}
            </div>
        </div>
    )
}

const InfoRow = ({ icon, text }: any) => {
    return (
        <div className="text-sm text-koela-muted flex items-center">
            <span className="w-5 flex justify-center text-koela-muted/80 mr-2">{icon}</span>
            <span>{text}</span>
        </div>
    )
}

const ChevronDownIcon = ({ size, className }: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m6 9 6 6 6-6"/>
  </svg>
)
