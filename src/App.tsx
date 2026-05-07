import { Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 text-center">
      <div className="space-y-4">
        <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mx-auto border border-blue-500/20">
          <Terminal className="w-8 h-8 text-blue-500" />
        </div>
        <h1 className="text-zinc-200 font-mono text-sm tracking-widest uppercase">Omnilog Engine Active</h1>
        <p className="text-zinc-500 text-xs font-mono">Listening for telemetry streams...</p>
      </div>
    </div>
  );
}
