import React from 'react';

interface LessonDiagramProps {
  diagramId: string;
  caption: string;
}

export const LessonDiagram: React.FC<LessonDiagramProps> = ({ diagramId, caption }) => {
  const renderDiagramSvg = () => {
    switch (diagramId) {
      case 'm01-communication':
        return (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img" aria-label={caption}>
            <rect x="24" y="55" width="130" height="72" rx="10" className="fill-slate-900 stroke-sky-500/60" strokeWidth="1.5" />
            <text x="89" y="86" textAnchor="middle" className="fill-sky-300 text-xs font-semibold">Sender Host</text>
            <text x="89" y="106" textAnchor="middle" className="fill-slate-400 font-mono text-[10px]">Encodes Message</text>

            <rect x="260" y="24" width="200" height="44" rx="8" className="fill-slate-900/90 stroke-cyan-500/50" strokeWidth="1.2" />
            <text x="360" y="43" textAnchor="middle" className="fill-cyan-300 text-[11px] font-semibold">Protocol Rules</text>
            <text x="360" y="58" textAnchor="middle" className="fill-slate-400 font-mono text-[10px]">Syntax · Semantics · Timing</text>

            <line x1="154" y1="91" x2="566" y2="91" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="6 5" />
            <rect x="275" y="103" width="170" height="30" rx="6" className="fill-slate-900 stroke-slate-700" />
            <text x="360" y="122" textAnchor="middle" className="fill-slate-200 font-mono text-[11px]">Medium (Copper / Fiber / RF)</text>

            <rect x="566" y="55" width="130" height="72" rx="10" className="fill-slate-900 stroke-emerald-500/60" strokeWidth="1.5" />
            <text x="631" y="86" textAnchor="middle" className="fill-emerald-300 text-xs font-semibold">Receiver Host</text>
            <text x="631" y="106" textAnchor="middle" className="fill-slate-400 font-mono text-[10px]">Decodes Message</text>
          </svg>
        );

      case 'm01-architecture':
        return (
          <svg viewBox="0 0 720 200" className="w-full h-auto" role="img" aria-label={caption}>
            <text x="175" y="26" textAnchor="middle" className="fill-sky-300 text-xs font-semibold">Peer-to-Peer (Symmetric)</text>
            <line x1="100" y1="75" x2="250" y2="75" stroke="#38BDF8" strokeWidth="1.8" />
            <line x1="100" y1="75" x2="175" y2="150" stroke="#38BDF8" strokeWidth="1.8" />
            <line x1="250" y1="75" x2="175" y2="150" stroke="#38BDF8" strokeWidth="1.8" />
            {[[100, 75, 'Peer A'], [250, 75, 'Peer B'], [175, 150, 'Peer C']].map(([x, y, lbl]) => (
              <g key={String(lbl)}>
                <circle cx={Number(x)} cy={Number(y)} r="22" className="fill-slate-900 stroke-sky-400" strokeWidth="1.5" />
                <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-slate-200 text-[11px]">{lbl}</text>
              </g>
            ))}

            <line x1="360" y1="20" x2="360" y2="185" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />

            <text x="545" y="26" textAnchor="middle" className="fill-emerald-300 text-xs font-semibold">Client-Server (Centralized)</text>
            <rect x="495" y="45" width="100" height="44" rx="8" className="fill-slate-900 stroke-emerald-400" strokeWidth="1.6" />
            <text x="545" y="71" textAnchor="middle" className="fill-emerald-300 text-xs font-semibold">Core Server</text>
            {[440, 545, 650].map((cx, i) => (
              <g key={cx}>
                <line x1="545" y1="89" x2={cx} y2="140" stroke="#10B981" strokeWidth="1.8" />
                <rect x={cx - 34} y="140" width="68" height="34" rx="6" className="fill-slate-900 stroke-slate-600" />
                <text x={cx} y="161" textAnchor="middle" className="fill-slate-200 text-[11px]">Client {i + 1}</text>
              </g>
            ))}
          </svg>
        );

      case 'm02-scopes':
        return (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img" aria-label={caption}>
            {[
              { x: 25, w: 155, title: 'PAN', range: '1 – 10 m', tech: 'Bluetooth / USB', color: 'stroke-cyan-400 fill-cyan-500/10' },
              { x: 195, w: 155, title: 'LAN', range: '10 m – 1 km', tech: 'Ethernet / Wi-Fi', color: 'stroke-sky-400 fill-sky-500/10' },
              { x: 365, w: 155, title: 'MAN', range: '5 – 50 km', tech: 'Metro Fiber Ring', color: 'stroke-indigo-400 fill-indigo-500/10' },
              { x: 535, w: 160, title: 'WAN', range: '50 km – Global', tech: 'MPLS / Submarine', color: 'stroke-emerald-400 fill-emerald-500/10' },
            ].map((item) => (
              <g key={item.title}>
                <rect x={item.x} y="30" width={item.w} height="130" rx="10" className={item.color} strokeWidth="1.5" />
                <text x={item.x + item.w / 2} y="65" textAnchor="middle" className="fill-slate-100 text-base font-bold">{item.title}</text>
                <text x={item.x + item.w / 2} y="95" textAnchor="middle" className="fill-sky-300 font-mono text-xs">{item.range}</text>
                <text x={item.x + item.w / 2} y="125" textAnchor="middle" className="fill-slate-400 text-[11px]">{item.tech}</text>
              </g>
            ))}
          </svg>
        );

      case 'm03-topologies':
        return (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img" aria-label={caption}>
            {/* Bus */}
            <text x="95" y="25" textAnchor="middle" className="fill-slate-200 text-xs font-semibold">Bus</text>
            <line x1="30" y1="95" x2="160" y2="95" stroke="#38BDF8" strokeWidth="3" />
            {[50, 95, 140].map((x) => (
              <g key={x}>
                <line x1={x} y1="95" x2={x} y2="62" stroke="#64748B" strokeWidth="1.5" />
                <circle cx={x} cy="56" r="8" className="fill-slate-900 stroke-sky-400" strokeWidth="1.4" />
              </g>
            ))}
            <text x="95" y="145" textAnchor="middle" className="fill-slate-400 text-[10px]">1 backbone break halts all</text>

            {/* Star */}
            <text x="275" y="25" textAnchor="middle" className="fill-slate-200 text-xs font-semibold">Star</text>
            {[[230, 58], [320, 58], [230, 128], [320, 128]].map(([x, y], idx) => (
              <g key={idx}>
                <line x1="275" y1="93" x2={x} y2={y} stroke="#38BDF8" strokeWidth="1.6" />
                <circle cx={x} cy={y} r="8" className="fill-slate-900 stroke-sky-400" strokeWidth="1.4" />
              </g>
            ))}
            <rect x="261" y="81" width="28" height="24" rx="4" className="fill-slate-900 stroke-cyan-400" strokeWidth="1.6" />
            <text x="275" y="158" textAnchor="middle" className="fill-slate-400 text-[10px]">Isolates host cable faults</text>

            {/* Ring */}
            <text x="455" y="25" textAnchor="middle" className="fill-slate-200 text-xs font-semibold">Ring</text>
            <circle cx="455" cy="93" r="36" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
            {[[455, 57], [491, 93], [455, 129], [419, 93]].map(([x, y], idx) => (
              <circle key={idx} cx={x} cy={y} r="8" className="fill-slate-900 stroke-sky-400" strokeWidth="1.4" />
            ))}
            <text x="455" y="158" textAnchor="middle" className="fill-slate-400 text-[10px]">Closed point-to-point loop</text>

            {/* Full Mesh */}
            <text x="625" y="25" textAnchor="middle" className="fill-slate-200 text-xs font-semibold">Full Mesh</text>
            {(() => {
              const pts = [[590, 62], [660, 62], [590, 124], [660, 124]];
              const lines = [];
              for (let i = 0; i < pts.length; i++) {
                for (let j = i + 1; j < pts.length; j++) {
                  lines.push(
                    <line
                      key={`${i}-${j}`}
                      x1={pts[i][0]}
                      y1={pts[i][1]}
                      x2={pts[j][0]}
                      y2={pts[j][1]}
                      stroke="#10B981"
                      strokeWidth="1.4"
                    />
                  );
                }
              }
              return (
                <>
                  {lines}
                  {pts.map(([x, y], idx) => (
                    <circle key={idx} cx={x} cy={y} r="8" className="fill-slate-900 stroke-emerald-400" strokeWidth="1.4" />
                  ))}
                </>
              );
            })()}
            <text x="625" y="158" textAnchor="middle" className="fill-slate-400 text-[10px]">n(n-1)/2 redundant paths</text>
          </svg>
        );

      case 'm04-devices':
        return (
          <svg viewBox="0 0 720 180" className="w-full h-auto" role="img" aria-label={caption}>
            <line x1="95" y1="88" x2="610" y2="88" stroke="#38BDF8" strokeWidth="2.2" />
            {[
              { x: 90, title: 'ISP Line', sub: 'WAN Carrier' },
              { x: 220, title: 'Modem', sub: 'L1 Demod' },
              { x: 350, title: 'Router', sub: 'L3 IP / NAT' },
              { x: 480, title: 'Switch', sub: 'L2 MAC CAM' },
              { x: 615, title: 'PCs & AP', sub: 'Wired + Wi-Fi' },
            ].map((d) => (
              <g key={d.title}>
                <rect x={d.x - 52} y="56" width="104" height="64" rx="8" className="fill-slate-900 stroke-sky-500/60" strokeWidth="1.5" />
                <text x={d.x} y="83" textAnchor="middle" className="fill-slate-100 text-xs font-semibold">{d.title}</text>
                <text x={d.x} y="103" textAnchor="middle" className="fill-cyan-300 font-mono text-[10px]">{d.sub}</text>
              </g>
            ))}
          </svg>
        );

      case 'm05-models':
        return (
          <svg viewBox="0 0 720 240" className="w-full h-auto" role="img" aria-label={caption}>
            <text x="190" y="20" textAnchor="middle" className="fill-sky-300 text-xs font-semibold">OSI 7-Layer Model</text>
            <text x="530" y="20" textAnchor="middle" className="fill-emerald-300 text-xs font-semibold">TCP/IP 4-Layer Model</text>
            {[
              ['7. Application', 34],
              ['6. Presentation', 62],
              ['5. Session', 90],
              ['4. Transport', 118],
              ['3. Network', 146],
              ['2. Data Link', 174],
              ['1. Physical', 202],
            ].map(([lbl, y]) => (
              <g key={String(lbl)}>
                <rect x="65" y={Number(y)} width="250" height="24" rx="5" className="fill-slate-900 stroke-sky-500/50" />
                <text x="190" y={Number(y) + 16} textAnchor="middle" className="fill-slate-200 text-xs font-medium">{lbl}</text>
              </g>
            ))}
            {[
              { lbl: 'Application (HTTP, DNS, SSH)', y: 34, h: 80 },
              { lbl: 'Transport (TCP, UDP)', y: 118, h: 24 },
              { lbl: 'Internet (IPv4, IPv6, ICMP)', y: 146, h: 24 },
              { lbl: 'Network Access (Ethernet, Wi-Fi)', y: 174, h: 52 },
            ].map((b) => (
              <g key={b.lbl}>
                <rect x="395" y={b.y} width="265" height={b.h} rx="6" className="fill-slate-900 stroke-emerald-500/50" />
                <text x="527" y={b.y + b.h / 2 + 4} textAnchor="middle" className="fill-emerald-200 text-xs font-medium">{b.lbl}</text>
              </g>
            ))}
          </svg>
        );

      case 'm06-encapsulation':
        return (
          <svg viewBox="0 0 720 185" className="w-full h-auto" role="img" aria-label={caption}>
            <rect x="30" y="50" width="90" height="46" rx="6" className="fill-sky-500/20 stroke-sky-400" />
            <text x="75" y="77" textAnchor="middle" className="fill-sky-200 text-xs font-semibold">L2 Header</text>

            <rect x="124" y="50" width="90" height="46" rx="6" className="fill-indigo-500/20 stroke-indigo-400" />
            <text x="169" y="77" textAnchor="middle" className="fill-indigo-200 text-xs font-semibold">L3 IP Hdr</text>

            <rect x="218" y="50" width="95" height="46" rx="6" className="fill-cyan-500/20 stroke-cyan-400" />
            <text x="265" y="77" textAnchor="middle" className="fill-cyan-200 text-xs font-semibold">L4 TCP Hdr</text>

            <rect x="317" y="50" width="260" height="46" rx="6" className="fill-emerald-500/20 stroke-emerald-400" />
            <text x="447" y="77" textAnchor="middle" className="fill-emerald-200 text-xs font-semibold">Application Payload (Data)</text>

            <rect x="581" y="50" width="105" height="46" rx="6" className="fill-amber-500/20 stroke-amber-400" />
            <text x="633" y="77" textAnchor="middle" className="fill-amber-200 text-xs font-semibold">L2 FCS Trailer</text>

            <text x="360" y="135" textAnchor="middle" className="fill-slate-400 font-mono text-xs">
              Data → Segment/Datagram → IP Packet → Ethernet Frame → Physical Bits (010110...)
            </text>
          </svg>
        );

      case 'm07-pdus':
        return (
          <svg viewBox="0 0 720 175" className="w-full h-auto" role="img" aria-label={caption}>
            <rect x="20" y="25" width="680" height="124" rx="10" className="fill-slate-900 stroke-sky-500/60" />
            <text x="40" y="47" className="fill-sky-300 font-mono text-xs">Ethernet II Frame (Src/Dst MAC, EtherType 0x0800)</text>
            <rect x="44" y="60" width="560" height="74" rx="8" className="fill-slate-800/80 stroke-indigo-400/70" />
            <text x="62" y="80" className="fill-indigo-300 font-mono text-xs">IPv4 Packet (Src/Dst IP, TTL, Proto 6=TCP / 17=UDP)</text>
            <rect x="68" y="92" width="510" height="32" rx="6" className="fill-emerald-950/70 stroke-emerald-400/70" />
            <text x="323" y="112" textAnchor="middle" className="fill-emerald-200 font-mono text-xs">
              TCP Segment (20B+ Hdr, Ports, Seq/Ack) OR UDP Datagram (8B Hdr) + Data
            </text>
            <rect x="614" y="60" width="70" height="74" rx="6" className="fill-amber-500/15 stroke-amber-400" />
            <text x="649" y="102" textAnchor="middle" className="fill-amber-300 font-mono text-xs">FCS</text>
          </svg>
        );

      case 'm08-mac-switch':
        return (
          <svg viewBox="0 0 720 180" className="w-full h-auto" role="img" aria-label={caption}>
            <rect x="25" y="45" width="290" height="86" rx="8" className="fill-slate-900 stroke-sky-500/60" />
            <text x="170" y="70" textAnchor="middle" className="fill-sky-300 font-mono text-xs">OUI (Vendor 24 bits)</text>
            <text x="170" y="100" textAnchor="middle" className="fill-slate-100 font-mono text-lg font-bold">00:1A:2B</text>
            <rect x="335" y="45" width="360" height="86" rx="8" className="fill-slate-900 stroke-emerald-500/60" />
            <text x="515" y="70" textAnchor="middle" className="fill-emerald-300 font-mono text-xs">NIC Specific ID (24 bits)</text>
            <text x="515" y="100" textAnchor="middle" className="fill-slate-100 font-mono text-lg font-bold">3C:4D:5E</text>
            <text x="360" y="158" textAnchor="middle" className="fill-slate-400 font-mono text-xs">
              Switch learns Source MAC → Ingress Port | Unknown or FF:FF:FF:FF:FF:FF → Floods other ports
            </text>
          </svg>
        );

      case 'm09-ipv4-bits':
        return (
          <svg viewBox="0 0 720 175" className="w-full h-auto" role="img" aria-label={caption}>
            {[
              { label: 'Octet 1 (8 bits)', dec: '192', bin: '11000000', x: 25 },
              { label: 'Octet 2 (8 bits)', dec: '168', bin: '10101000', x: 195 },
              { label: 'Octet 3 (8 bits)', dec: '10', bin: '00001010', x: 365 },
              { label: 'Octet 4 (8 bits)', dec: '25', bin: '00011001', x: 535 },
            ].map((o) => (
              <g key={o.label}>
                <rect x={o.x} y="32" width="155" height="96" rx="8" className="fill-slate-900 stroke-sky-500/60" />
                <text x={o.x + 77} y="54" textAnchor="middle" className="fill-slate-400 text-[11px]">{o.label}</text>
                <text x={o.x + 77} y="85" textAnchor="middle" className="fill-sky-300 font-mono text-xl font-bold">{o.dec}</text>
                <text x={o.x + 77} y="111" textAnchor="middle" className="fill-emerald-300 font-mono text-xs">{o.bin}</text>
              </g>
            ))}
            <text x="360" y="156" textAnchor="middle" className="fill-slate-400 font-mono text-xs">
              Bit Weights per Octet: 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1 (Range 0–255)
            </text>
          </svg>
        );

      case 'm10-nat':
        return (
          <svg viewBox="0 0 720 175" className="w-full h-auto" role="img" aria-label={caption}>
            <rect x="25" y="42" width="190" height="90" rx="8" className="fill-slate-900 stroke-emerald-500/60" />
            <text x="120" y="72" textAnchor="middle" className="fill-emerald-300 text-xs font-semibold">Internal Private LAN</text>
            <text x="120" y="96" textAnchor="middle" className="fill-slate-200 font-mono text-xs">192.168.10.25:51402</text>
            <text x="120" y="114" textAnchor="middle" className="fill-slate-400 text-[10px]">RFC 1918 Space</text>

            <line x1="215" y1="87" x2="275" y2="87" stroke="#10B981" strokeWidth="2.2" />
            <rect x="275" y="38" width="170" height="98" rx="8" className="fill-slate-900 stroke-sky-400" strokeWidth="1.6" />
            <text x="360" y="68" textAnchor="middle" className="fill-sky-300 text-xs font-semibold">NAT / PAT Gateway</text>
            <text x="360" y="92" textAnchor="middle" className="fill-slate-200 font-mono text-[11px]">203.0.113.14:40001</text>
            <text x="360" y="114" textAnchor="middle" className="fill-slate-400 text-[10px]">Public WAN Interface</text>

            <line x1="445" y1="87" x2="505" y2="87" stroke="#38BDF8" strokeWidth="2.2" />
            <rect x="505" y="42" width="190" height="90" rx="8" className="fill-slate-900 stroke-indigo-400/60" />
            <text x="600" y="72" textAnchor="middle" className="fill-indigo-300 text-xs font-semibold">Public Internet Server</text>
            <text x="600" y="96" textAnchor="middle" className="fill-slate-200 font-mono text-xs">93.184.216.34:443</text>
            <text x="600" y="114" textAnchor="middle" className="fill-slate-400 text-[10px]">Globally Routable</text>
          </svg>
        );

      case 'm11-cidr-bits':
        return (
          <svg viewBox="0 0 720 175" className="w-full h-auto" role="img" aria-label={caption}>
            <rect x="28" y="35" width="490" height="62" rx="8" className="fill-sky-500/15 stroke-sky-400" strokeWidth="1.5" />
            <text x="273" y="60" textAnchor="middle" className="fill-sky-300 text-xs font-semibold">Network Prefix Bits (/26 = 26 bits locked by 1s)</text>
            <text x="273" y="81" textAnchor="middle" className="fill-slate-100 font-mono text-xs">10101100 . 00010000 . 00101101 . 10</text>

            <rect x="526" y="35" width="166" height="62" rx="8" className="fill-emerald-500/15 stroke-emerald-400" strokeWidth="1.5" />
            <text x="609" y="60" textAnchor="middle" className="fill-emerald-300 text-xs font-semibold">Host Bits (6 bits)</text>
            <text x="609" y="81" textAnchor="middle" className="fill-slate-100 font-mono text-xs">000000 – 111111</text>

            <text x="360" y="135" textAnchor="middle" className="fill-slate-400 font-mono text-xs">
              All Host Bits 0 = Network Address (.128) | All Host Bits 1 = Broadcast Address (.191)
            </text>
          </svg>
        );

      case 'm12-vlsm':
        return (
          <svg viewBox="0 0 720 170" className="w-full h-auto" role="img" aria-label={caption}>
            <text x="360" y="24" textAnchor="middle" className="fill-slate-200 font-mono text-xs font-semibold">
              192.168.10.0/24 Total Space (256 Addresses)
            </text>
            <rect x="25" y="45" width="170" height="72" rx="6" className="fill-sky-500/20 stroke-sky-400" />
            <text x="110" y="75" textAnchor="middle" className="fill-sky-200 text-xs font-semibold">Eng (/26)</text>
            <text x="110" y="96" textAnchor="middle" className="fill-slate-300 font-mono text-[10px]">.0 – .63 (64)</text>

            <rect x="199" y="45" width="90" height="72" rx="6" className="fill-cyan-500/20 stroke-cyan-400" />
            <text x="244" y="75" textAnchor="middle" className="fill-cyan-200 text-xs font-semibold">IT (/27)</text>
            <text x="244" y="96" textAnchor="middle" className="fill-slate-300 font-mono text-[10px]">.64–.95</text>

            <rect x="293" y="45" width="90" height="72" rx="6" className="fill-emerald-500/20 stroke-emerald-400" />
            <text x="338" y="75" textAnchor="middle" className="fill-emerald-200 text-xs font-semibold">Guest (/27)</text>
            <text x="338" y="96" textAnchor="middle" className="fill-slate-300 font-mono text-[10px]">.96–.127</text>

            <rect x="387" y="45" width="58" height="72" rx="6" className="fill-indigo-500/20 stroke-indigo-400" />
            <text x="416" y="75" textAnchor="middle" className="fill-indigo-200 text-[11px] font-semibold">HR</text>
            <text x="416" y="96" textAnchor="middle" className="fill-slate-300 font-mono text-[9px]">/28</text>

            <rect x="449" y="45" width="58" height="72" rx="6" className="fill-amber-500/20 stroke-amber-400" />
            <text x="478" y="75" textAnchor="middle" className="fill-amber-200 text-[11px] font-semibold">Fin</text>
            <text x="478" y="96" textAnchor="middle" className="fill-slate-300 font-mono text-[9px]">/28</text>

            <rect x="511" y="45" width="184" height="72" rx="6" className="fill-slate-900 stroke-slate-700" strokeDasharray="4 4" />
            <text x="603" y="75" textAnchor="middle" className="fill-slate-400 text-xs">Reserved Spare</text>
            <text x="603" y="96" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">.160 – .255</text>
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 720 175" className="w-full h-auto" role="img" aria-label={caption}>
            <rect x="25" y="38" width="325" height="72" rx="8" className="fill-sky-500/15 stroke-sky-400" />
            <text x="187" y="64" textAnchor="middle" className="fill-sky-300 text-xs font-semibold">64-bit Network & Subnet Prefix (/64)</text>
            <text x="187" y="89" textAnchor="middle" className="fill-slate-100 font-mono text-sm">2001 : 0db8 : 000a : 0010</text>

            <rect x="370" y="38" width="325" height="72" rx="8" className="fill-emerald-500/15 stroke-emerald-400" />
            <text x="532" y="64" textAnchor="middle" className="fill-emerald-300 text-xs font-semibold">64-bit Interface ID</text>
            <text x="532" y="89" textAnchor="middle" className="fill-slate-100 font-mono text-sm">0000 : 0000 : 0000 : 0001</text>

            <text x="360" y="146" textAnchor="middle" className="fill-slate-400 font-mono text-xs">
              Compressed Canonical Form (RFC 5952): 2001:db8:a:10::1
            </text>
          </svg>
        );
    }
  };

  return (
    <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4">
      {renderDiagramSvg()}
      <figcaption className="mt-2.5 text-center text-xs text-slate-400">
        {caption}
      </figcaption>
    </figure>
  );
};
