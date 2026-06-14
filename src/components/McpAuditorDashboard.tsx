"use client";

import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";

interface AuditReport {
  apiKeyId: string;
  timeframe: string;
  status: string;
  totalEvents: number;
  impactedSystems: string[];
  dataLeaked: { type: string; count: number; confidence: string }[];
  recommendation: string;
  splQueryUsed: string;
}

export function McpAuditorDashboard() {
  const [loading, setLoading] = useState(false);
  const [executionTrace, setExecutionTrace] = useState<string[]>([]);
  const [report, setReport] = useState<AuditReport | null>(null);
  
  // New State for Video Demo Features
  const [showToast, setShowToast] = useState(false);
  const [remediating, setRemediating] = useState(false);
  const [resolved, setResolved] = useState(false);

  // Simulate a WAF alert arriving 2 seconds after the dashboard is opened
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowToast(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const triggerIncident = async () => {
    setShowToast(false);
    setLoading(true);
    setResolved(false);
    setExecutionTrace([]);
    setReport(null);

    // Initial log of the leak
    const initialLog = `[${new Date().toISOString().split('T')[1].slice(0,-1)}] WAF_ALERT: Data leak blocked on proxy. Extracting compromised apiKeyId 'AK-778X9'...`;
    setExecutionTrace([initialLog]);

    try {
      const res = await fetch("/api/mcp-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKeyId: "AK-778X9" })
      });
      const data = await res.json();
      
      if (data.success) {
        // Stream the traces line by line for the demo video effect
        const traces = data.executionTrace;
        for (let i = 0; i < traces.length; i++) {
          await new Promise(r => setTimeout(r, 600 + Math.random() * 800)); // Delay between lines
          const timeStr = new Date().toISOString().split('T')[1].slice(0,-1);
          setExecutionTrace(prev => [...prev, `[${timeStr}] ${traces[i]}`]);
        }
        
        // Short pause before revealing report
        await new Promise(r => setTimeout(r, 1000));
        setReport(data.report);
      }
    } catch (err) {
      console.error(err);
      setExecutionTrace(prev => [...prev, `[${new Date().toISOString().split('T')[1].slice(0,-1)}] ERROR: Agent communication failed.`]);
    } finally {
      setLoading(false);
    }
  };

  const executeRemediation = async () => {
    if (!report || resolved) return;
    setRemediating(true);
    
    // Simulate remediation steps
    await new Promise(r => setTimeout(r, 1000));
    const timeStr1 = new Date().toISOString().split('T')[1].slice(0,-1);
    setExecutionTrace(prev => [...prev, `[${timeStr1}] MCP: Calling AWS_IAM_Tool...`]);
    
    await new Promise(r => setTimeout(r, 1500));
    const timeStr2 = new Date().toISOString().split('T')[1].slice(0,-1);
    setExecutionTrace(prev => [...prev, `[${timeStr2}] MCP: AWS_IAM_Tool => Key 'AK-778X9' revoked successfully.`]);
    
    await new Promise(r => setTimeout(r, 800));
    const timeStr3 = new Date().toISOString().split('T')[1].slice(0,-1);
    setExecutionTrace(prev => [...prev, `[${timeStr3}] Agent: Remediation complete. Incident closed.`]);
    
    setResolved(true);
    setRemediating(false);
    setReport({ ...report, status: "RESOLVED" });
  };

  return (
    <div className="flex flex-col h-full font-sans relative">
      
      {/* Toast Notification for WAF Alert */}
      {showToast && (
        <div className="absolute top-6 right-8 z-50 animate-fade-in-up">
          <div className="bg-[#121316] border border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)] rounded-lg p-4 flex items-start gap-4 max-w-sm">
            <ShieldAlert className="text-red-500 w-6 h-6 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-red-500 font-bold text-sm">CRITICAL: WAF Alert Detected</h4>
              <p className="text-brand-muted text-xs mt-1 mb-3">Unauthorized access attempt blocked on production proxy. Key AK-778X9 compromised.</p>
              <button 
                onClick={triggerIncident}
                className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/30 px-3 py-1.5 rounded text-xs font-bold transition-colors w-full"
              >
                Trigger Auditor Triage
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="flex justify-between items-center px-8 py-5 border-b border-[#1e293b] bg-[#090a0b] shrink-0">
        <div>
          <h1 className="text-xl font-semibold text-white">Triage Desk</h1>
          <p className="text-xs text-[#64748b] mt-1">Monitor and trigger autonomous agent actions.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="bg-transparent text-white border border-[#334155] hover:bg-white/5 font-medium px-4 py-2 rounded-md text-xs transition-colors">
            New Analysis
          </button>
          <button
            onClick={triggerIncident}
            disabled={loading || remediating}
            className="bg-[#00ff66] text-black hover:opacity-90 font-bold px-4 py-2 rounded-md text-xs transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading && (
              <svg className="animate-spin h-3 w-3 text-black" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
            {loading ? "Agent Executing..." : "Trigger Simulation"}
          </button>
        </div>
      </header>

      {/* Main Grid Area */}
      <div className="flex-1 p-8 grid grid-cols-1 xl:grid-cols-2 gap-8 overflow-y-auto">
        
        {/* Left Col: Terminal Log */}
        <div className="flex flex-col border border-[#1e293b] bg-[#121316] rounded-md overflow-hidden min-h-[500px]">
          <div className="px-4 py-3 border-b border-[#1e293b] flex items-center justify-between bg-[#090a0b]">
            <h2 className="text-xs font-semibold text-white tracking-widest uppercase">Agent Console</h2>
            <span className="text-[10px] font-mono text-[#64748b]">stdout</span>
          </div>
          
          <div className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-2 relative">
            {executionTrace.length === 0 && !loading && (
              <div className="text-[#334155] flex items-center justify-center h-full">System idle. Awaiting command.</div>
            )}
            {executionTrace.map((trace, idx) => (
              <div key={idx} className="flex gap-3 animate-fade-in-up">
                <span className="text-[#334155] shrink-0">{String(idx + 1).padStart(2, '0')}</span>
                <span className={`break-all ${
                  trace.includes("MCP:") ? "text-blue-400" : 
                  trace.includes("WAF") ? "text-red-400" : 
                  trace.includes("Report finalized") || trace.includes("SUCCESS") || trace.includes("closed") ? "text-[#00ff66]" :
                  "text-[#64748b]"
                }`}>
                  {trace}
                </span>
              </div>
            ))}
            {(loading || remediating) && (
              <div className="flex gap-3 animate-pulse mt-2">
                <span className="text-[#334155] shrink-0">{String(executionTrace.length + 1).padStart(2, '0')}</span>
                <span className="text-[#00ff66]">█</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Blast Radius Report */}
        <div className="flex flex-col border border-[#1e293b] bg-[#090a0b] rounded-md overflow-hidden min-h-[500px]">
          <div className="px-4 py-3 border-b border-[#1e293b] flex justify-between items-center bg-[#121316]">
            <h2 className="text-xs font-semibold text-white tracking-widest uppercase flex items-center gap-2">
              Blast Radius Report
            </h2>
            {report && (
              <span className={`px-2 py-0.5 border rounded text-[10px] font-mono uppercase tracking-wider ${
                resolved 
                  ? "border-green-500/30 text-green-500 bg-green-500/10" 
                  : "border-red-500/30 text-red-500 bg-red-500/10 animate-pulse"
              }`}>
                {report.status}
              </span>
            )}
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {!report ? (
               <div className="flex items-center justify-center h-full text-[#334155] text-sm font-mono">
                 No output.
               </div>
            ) : (
              <div className="p-6 animate-fade-in-up">
                
                {/* Meta Grid */}
                <div className="grid grid-cols-2 border border-[#1e293b] rounded-md overflow-hidden mb-6">
                  <div className="p-4 border-b border-r border-[#1e293b] bg-[#121316]">
                    <p className="text-[10px] text-[#64748b] uppercase tracking-widest mb-1">Target Identity</p>
                    <p className="text-sm text-white font-mono">{report.apiKeyId}</p>
                  </div>
                  <div className="p-4 border-b border-[#1e293b] bg-[#121316]">
                    <p className="text-[10px] text-[#64748b] uppercase tracking-widest mb-1">Timeframe</p>
                    <p className="text-sm text-white">{report.timeframe}</p>
                  </div>
                  <div className="p-4 border-r border-[#1e293b]">
                    <p className="text-2xl text-white font-mono">{report.totalEvents}</p>
                    <p className="text-[10px] text-[#64748b] uppercase tracking-widest mt-1">Anomalous Events</p>
                  </div>
                  <div className="p-4">
                    <p className="text-2xl text-white font-mono">{report.impactedSystems.length}</p>
                    <p className="text-[10px] text-[#64748b] uppercase tracking-widest mt-1">Compromised Systems</p>
                  </div>
                </div>

                {/* Leak Table */}
                <div className="mb-6">
                  <h3 className="text-xs font-medium text-white mb-3">Leaked Data</h3>
                  <div className="border border-[#1e293b] rounded-md overflow-hidden text-sm">
                    {report.dataLeaked.map((leak, idx) => (
                      <div key={idx} className={`flex justify-between items-center p-3 ${idx !== 0 ? 'border-t border-[#1e293b]' : ''}`}>
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          <span className="text-gray-300">{leak.type} Data</span>
                        </div>
                        <div className="flex items-center gap-4 font-mono text-xs">
                          <span className="text-[#64748b]">{leak.count} records</span>
                          <span className="text-red-400">{leak.confidence} Conf</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SPL Query Block (Monaco) */}
                <div className="mb-6">
                  <h3 className="text-xs font-medium text-white mb-2">SPL Query (MCP Generated)</h3>
                  <div className="border border-[#1e293b] rounded-md overflow-hidden h-[120px] bg-[#090a0b]">
                    <Editor
                      height="100%"
                      defaultLanguage="spl"
                      theme="vs-dark"
                      value={report.splQueryUsed}
                      options={{
                        minimap: { enabled: false },
                        lineNumbers: "off",
                        readOnly: true,
                        wordWrap: "on",
                        scrollBeyondLastLine: false,
                        fontSize: 12,
                        padding: { top: 12, bottom: 12 }
                      }}
                    />
                  </div>
                </div>

                {/* Recommendation */}
                <div className="mt-8 border-t border-[#1e293b] pt-6">
                  <h4 className="text-xs font-medium text-white mb-2">Agent Recommendation</h4>
                  <p className="text-sm text-[#64748b] leading-relaxed mb-4">
                    {report.recommendation}
                  </p>
                  <button 
                    onClick={executeRemediation}
                    disabled={resolved || remediating}
                    className={`w-full font-bold px-4 py-3 rounded-md text-sm transition-colors uppercase tracking-widest flex items-center justify-center gap-2 ${
                      resolved 
                        ? "bg-green-500/10 text-green-500 border border-green-500/30 cursor-not-allowed"
                        : "bg-transparent text-[#00ff66] border border-[#00ff66]/30 hover:bg-[#00ff66]/10"
                    }`}
                  >
                    {remediating && (
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                    {resolved ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Remediation Executed
                      </>
                    ) : remediating ? "Executing..." : "Execute Remediation"}
                  </button>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
