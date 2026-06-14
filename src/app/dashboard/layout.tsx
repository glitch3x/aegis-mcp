export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#090a0b] text-white flex">
      
      {/* Fixed Left Sidebar */}
      <aside className="w-64 border-r border-brand-border bg-[#090a0b] flex flex-col shrink-0 h-screen sticky top-0">
        <div className="p-6 border-b border-brand-border flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold tracking-widest uppercase">
            <div className="w-4 h-4 bg-brand-emerald"></div>
            Aegis MCP
          </div>
          <span className="text-[10px] text-brand-emerald border border-brand-emerald/30 bg-brand-emerald/10 px-1.5 py-0.5 rounded font-mono">
            active
          </span>
        </div>

        {/* Search Mock */}
        <div className="p-4 border-b border-brand-border">
          <div className="bg-brand-surface border border-brand-border rounded px-3 py-2 text-xs text-brand-muted flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors">
            <span>Search or run...</span>
            <span className="font-mono bg-brand-faint px-1 rounded">⌘K</span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            <li>
              <a href="#" className="flex px-6 py-2 text-sm text-brand-emerald bg-brand-emerald/5 border-r-2 border-brand-emerald font-medium">
                Triage Desk
              </a>
            </li>
            <li>
              <a href="#" className="flex px-6 py-2 text-sm text-brand-muted hover:text-white transition-colors">
                Active Scans
              </a>
            </li>
            <li>
              <a href="#" className="flex px-6 py-2 text-sm text-brand-muted hover:text-white transition-colors">
                Agent Logs
              </a>
            </li>
            <li>
              <a href="#" className="flex px-6 py-2 text-sm text-brand-muted hover:text-white transition-colors">
                Historical Reports
              </a>
            </li>
          </ul>
        </nav>

        {/* Bottom Metrics */}
        <div className="p-4 border-t border-brand-border">
          <div className="flex flex-col gap-1 text-xs font-mono text-brand-muted">
            <div className="flex justify-between items-center">
              <span>Splunk Node</span>
              <span className="text-white">Prod-01</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Event Stream</span>
              <span className="text-brand-emerald">Syncing</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-[10px] text-brand-faint">v2.1.0-alpha</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto bg-[#090a0b]">
        {children}
      </main>

    </div>
  );
}
