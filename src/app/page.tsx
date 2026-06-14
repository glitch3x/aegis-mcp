import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#090a0b] flex flex-col font-sans text-white">
      
      {/* Sticky Top Nav */}
      <header className="sticky top-0 z-50 bg-[#090a0b]/90 backdrop-blur-sm border-b border-[#1e293b] px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 font-bold tracking-widest uppercase">
            <div className="w-4 h-4 bg-[#00ff66]"></div>
            Aegis MCP
            <span className="text-xs text-[#64748b] ml-2 tracking-normal normal-case border border-[#1e293b] px-2 py-0.5 rounded-full">Execution Layer</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-[#64748b]">
            <a href="#" className="hover:text-white transition-colors">System</a>
            <a href="#" className="hover:text-white transition-colors">Consensus</a>
            <a href="#" className="hover:text-white transition-colors">Receipts</a>
            <a href="#" className="hover:text-white transition-colors">Docs</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex gap-3 text-[#64748b]">
            {/* Mock Social Icons */}
            <div className="w-5 h-5 rounded-full bg-[#1e293b]"></div>
            <div className="w-5 h-5 rounded-full bg-[#1e293b]"></div>
          </div>
          <button className="bg-transparent text-white border border-[#334155] hover:bg-white/5 font-medium px-4 py-1.5 rounded-md text-xs transition-colors">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col lg:flex-row">
        
        {/* Left Col: Copy & CTAs */}
        <div className="flex-1 p-8 lg:p-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#1e293b]">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            State a thesis.<br/>
            <span className="text-[#64748b]">Aegis executes.</span>
          </h1>
          <p className="text-lg text-[#64748b] max-w-xl mb-10 leading-relaxed">
            Autonomous agentic loop connecting to the Splunk MCP Server. Define your breach parameters, and our layer pulls 24-hour historical traces to generate instant Blast Radius Reports.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/dashboard" className="bg-[#00ff66] text-black hover:opacity-90 font-bold px-8 py-4 rounded-md text-base transition-opacity">
              Enter Dashboard
            </Link>
            <a href="#" className="bg-transparent text-white border border-[#334155] hover:bg-white/5 font-medium px-8 py-4 rounded-md text-base transition-colors flex items-center gap-2">
              Read Documentation <span className="text-[#334155]">↗</span>
            </a>
          </div>
        </div>

        {/* Right Col: Terminal Simulation */}
        <div className="flex-1 bg-[#121316] p-8 lg:p-20 flex flex-col justify-center items-center">
          <div className="w-full max-w-lg bg-[#090a0b] border border-[#1e293b] rounded-lg overflow-hidden shadow-2xl">
            {/* Terminal Header */}
            <div className="bg-[#121316] border-b border-[#1e293b] px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              <span className="ml-4 text-xs font-mono text-[#64748b]">aegis@mcp-node ~</span>
            </div>
            {/* Terminal Body */}
            <div className="p-6 font-mono text-xs md:text-sm text-[#64748b] space-y-4">
              <div className="flex gap-2">
                <span className="text-[#00ff66]">❯</span>
                <span className="text-white">init_triage --target=AK-778X9</span>
              </div>
              <div className="text-[#334155] pl-4">Connecting to Splunk MCP Server... [OK]</div>
              <div className="text-[#334155] pl-4">Pulling 24h trace logs... [OK]</div>
              <div className="flex gap-2 mt-4">
                <span className="text-[#00ff66]">❯</span>
                <span className="text-white">generate_blast_report</span>
              </div>
              <div className="pl-4">
                <div className="text-yellow-400">WARN: 142 anomalous events detected.</div>
                <div className="text-red-400">CRIT: 3 downstream systems compromised.</div>
                <div className="text-[#00ff66] mt-2">Report finalized. Ready for review.</div>
              </div>
            </div>
          </div>
        </div>

      </main>
      
    </div>
  );
}
