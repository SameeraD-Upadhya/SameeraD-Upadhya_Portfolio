import { ShieldAlert, MapPin, RefreshCw, Droplets, Lock } from 'lucide-react';
import type { ProjectVisualTheme } from '../../data/projects';

interface ProjectVisualProps {
  theme: ProjectVisualTheme;
}

export function ProjectVisual({ theme }: ProjectVisualProps) {
  switch (theme) {
    case 'vajrastra':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#090B10] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#EF505B]">
              <ShieldAlert className="h-3.5 w-3.5" />
              Broken Trust Chain
            </span>
            <span className="rounded border border-[#242D3A] bg-[#151B26] px-2 py-0.5 font-mono text-[10px] text-[#A0A9B7]">
              ZERO-SSRF
            </span>
          </div>
          <div className="my-auto grid grid-cols-4 gap-2 py-4">
            {['01 Identity', '02 Pressure', '03 Action', '04 Objective'].map((step, i) => (
              <div
                key={step}
                className="flex flex-col justify-between rounded-lg border border-[#242D3A] bg-[#10141D] p-2.5"
              >
                <span className="font-mono text-[9px] text-[#64748B]">STEP {i + 1}</span>
                <span className="mt-2 font-mono text-[11px] font-medium text-[#F3F5F8]">
                  {step.split(' ')[1]}
                </span>
                <span
                  className={`mt-2 h-1 w-full rounded-full ${
                    i === 3 ? 'bg-[#EF505B]' : 'bg-[#3B82F6]/70'
                  }`}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#64748B]">
            <span>PII: [PHONE] [OTP] REDACTED</span>
            <span className="text-[#3B82F6]">GEMINI SEMANTIC LAYER</span>
          </div>
        </div>
      );

    case 'ecowatch':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#090B10] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#3B82F6]">
              <MapPin className="h-3.5 w-3.5" />
              Mysuru 65-Ward Choropleth
            </span>
            <span className="font-mono text-[10px] text-[#A0A9B7]">MCC // 9 ZONES</span>
          </div>
          <div className="my-auto flex items-center justify-center py-3">
            <div className="grid w-full grid-cols-6 gap-1.5">
              {Array.from({ length: 18 }).map((_, idx) => {
                const hot = idx === 4 || idx === 10 || idx === 14;
                const med = idx === 2 || idx === 7 || idx === 11;
                return (
                  <div
                    key={idx}
                    className={`h-6 rounded border border-[#242D3A]/80 transition-colors ${
                      hot
                        ? 'bg-[#EF505B]/45'
                        : med
                          ? 'bg-[#3B82F6]/35'
                          : 'bg-[#151B26]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#64748B]">
            <span>SLA TRACKER: ACTIVE</span>
            <span className="text-[#F3F5F8]">MONGODB AGGREGATION</span>
          </div>
        </div>
      );

    case 'invsync':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#090B10] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#3B82F6]">
              <RefreshCw className="h-3.5 w-3.5" />
              Transactional Outbox
            </span>
            <span className="font-mono text-[10px] text-[#A0A9B7]">PG 16 // GIN FTS</span>
          </div>
          <div className="my-auto flex flex-col gap-2 py-3">
            <div className="flex items-center justify-between rounded-lg border border-[#242D3A] bg-[#10141D] px-3 py-2 font-mono text-[11px]">
              <span className="text-[#A0A9B7]">inventory_levels</span>
              <span className="text-[#3B82F6]">→ outbox_events</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#242D3A] bg-[#10141D] px-3 py-2 font-mono text-[11px]">
              <span className="text-[#A0A9B7]">FOR UPDATE SKIP LOCKED</span>
              <span className="text-[#EF505B]">TTL HOLD</span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#64748B]">
            <span>INVARIANT: 0 ≤ reserved ≤ on_hand</span>
            <span className="text-[#3B82F6]">20/20 TESTS</span>
          </div>
        </div>
      );

    case 'precisionag':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#090B10] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#3B82F6]">
              <Droplets className="h-3.5 w-3.5" />
              Hydraulic Network Topology
            </span>
            <span className="font-mono text-[10px] text-[#A0A9B7]">FLOW // PRESSURE</span>
          </div>
          <div className="my-auto flex items-center justify-between gap-2 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3B82F6] bg-[#151B26] font-mono text-[10px] text-[#F3F5F8]">
              PUMP
            </div>
            <div className="h-[2px] flex-1 bg-gradient-to-r from-[#3B82F6] to-[#3B82F6]/30" />
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#242D3A] bg-[#10141D] font-mono text-[10px] text-[#A0A9B7]">
              VALVE
            </div>
            <div className="h-[2px] flex-1 bg-gradient-to-r from-[#3B82F6]/30 to-[#3B82F6]" />
            <div className="flex h-10 w-14 items-center justify-center rounded-lg border border-[#3B82F6]/60 bg-[#151B26] font-mono text-[10px] text-[#3B82F8]">
              CROP
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#64748B]">
            <span>ELEVATION-AWARE FLOW</span>
            <span className="text-[#3B82F6]">SOIL HYDRATION</span>
          </div>
        </div>
      );

    case 'zerotrust':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#090B10] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#EF505B]">
              <Lock className="h-3.5 w-3.5" />
              SOC Identity Correlation
            </span>
            <span className="rounded border border-[#EF505B]/40 bg-[#EF505B]/10 px-2 py-0.5 font-mono text-[10px] text-[#EF505B]">
              2ND PLACE
            </span>
          </div>
          <div className="my-auto grid grid-cols-2 gap-2.5 py-3">
            <div className="rounded-lg border border-[#242D3A] bg-[#10141D] p-3">
              <p className="font-mono text-[9px] text-[#64748B]">EVENT STREAM</p>
              <p className="mt-1 font-mono text-xs text-[#F3F5F8]">Okta + CloudTrail</p>
            </div>
            <div className="rounded-lg border border-[#242D3A] bg-[#10141D] p-3">
              <p className="font-mono text-[9px] text-[#64748B]">VERIFICATION</p>
              <p className="mt-1 font-mono text-xs text-[#3B82F6]">mTLS Zero Trust</p>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#64748B]">
            <span>ATTACK-CHAIN RECONSTRUCTION</span>
            <span className="text-[#EF505B]">TEAM HACKATHON</span>
          </div>
        </div>
      );
  }
}
