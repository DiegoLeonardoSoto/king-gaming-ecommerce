import { IconUser, IconUserEdit, IconReceipt2 } from "@tabler/icons-react";

const tabs = [
  { id: "personal", label: "Datos personales", icon: IconUserEdit },
  { id: "purchases", label: "Mis compras", icon: IconReceipt2 },
];

export default function ProfileSidebar({ activeTab, onTabChange }) {
  return (
    <aside className="bg-white rounded-md border border-surface p-6 flex flex-col items-center gap-6">
      <div className="w-20 h-20 rounded-full bg-surface grid place-items-center">
        <IconUser size={36} stroke={1.5} className="text-text-secondary" />
      </div>

      <nav className="w-full flex flex-col gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md font-heading text-sm uppercase font-semibold transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "bg-background text-white"
                  : "text-text-secondary hover:bg-surface hover:text-background"
              }`}
            >
              <tab.icon size={20} stroke={2} />
              {tab.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
