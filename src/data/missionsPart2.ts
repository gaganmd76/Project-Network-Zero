import { MissionDefinition } from '../types/network';

export const MISSIONS_PART_2: MissionDefinition[] = [
  {
    id: 5,
    code: 'M05',
    title: 'The Language of Networks',
    topic: 'OSI and TCP/IP Models',
    summary: 'Trace protocols through the 7-layer OSI reference model and map them onto the practical 4-layer TCP/IP stack.',
    difficulty: 'Intermediate',
    xpReward: { lesson: 75, lab: 110, assessment: 120 },
    briefing: {
      companyContext:
        'With NexaTech’s hardware online, developers are troubleshooting a failing internal web dashboard. Half the team blames the "cable", while backend developers blame "HTTP".',
      currentProblem:
        'Without a shared layered mental model, engineers talk past each other when diagnosing network faults.',
      incident:
        'Sarah Chen instituted a standard diagnostic checklist based on the OSI 7-layer model and the TCP/IP implementation stack.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'sarah',
      managerInstructions:
        'Master both models. Trace a message through all seven OSI layers, inspect each layer’s responsibilities and protocols, and map OSI layers accurately onto the TCP/IP suite.',
      objectives: [
        'Explain why layered network reference models simplify interoperability.',
        'Identify the function, PDU, and example protocols of all 7 OSI layers.',
        'Map the 7-layer OSI model cleanly to the 4-layer TCP/IP model.',
      ],
      expectedOutcome:
        'Clear layer-by-layer isolation diagnostics and accurate OSI-to-TCP/IP mapping.',
      skillsRequired: ['OSI Model', 'TCP/IP Model', 'Protocol Mapping'],
      estimatedTime: '20 min',
    },
    lessons: [
      {
        id: 'm05-l1',
        title: 'The OSI Seven-Layer Model & TCP/IP Suite',
        definition:
          'The Open Systems Interconnection (OSI) model is a 7-layer conceptual framework standardizing network functions, while the TCP/IP (DoD) model is the 4-layer practical protocol architecture powering the modern Internet.',
        simpleExplanation:
          'Instead of building one giant tangled piece of networking software, engineers divide communication into stacked layers—each layer handles one specific job and hands the result to the layer above or below it.',
        technicalExplanation:
          'OSI defines 7 distinct layers from bottom to top:\n• Layer 1 (Physical): Bit-level transmission over electrical, optical, or RF media (RJ45, Cat6, fiber optics).\n• Layer 2 (Data Link): Node-to-node framing, error detection (FCS/CRC), and physical MAC addressing (Ethernet 802.3, Wi-Fi 802.11).\n• Layer 3 (Network): Logical addressing and end-to-end path selection across networks (IPv4, IPv6, ICMP, OSPF).\n• Layer 4 (Transport): Process-to-process delivery, segmentation, port numbers, reliability, and flow control (TCP, UDP).\n• Layer 5 (Session): Establishing, managing, and tearing down communication sessions.\n• Layer 6 (Presentation): Data syntax translation, character encoding (UTF-8), compression, and encryption (TLS/SSL formatting).\n• Layer 7 (Application): Network-aware application protocols directly serving user software (HTTP, DNS, SMTP, SSH).\n\nThe practical TCP/IP model consolidates these into 4 layers: Network Access (OSI L1–L2), Internet (OSI L3), Transport (OSI L4), and Application (OSI L5–L7).',
        analogy:
          'Shipping an international package: the CEO writes a letter (Application), translates it to French and seals it (Presentation), logs a transaction reference (Session), boxes it with fragile/tracking labels (Transport), addresses the city/country (Network), loads it on a local delivery truck (Data Link), and drives on asphalt highways (Physical).',
        terminology: [
          { term: 'Protocol Data Unit (PDU)', definition: 'The named chunk of data at a given layer: Bits (L1), Frame (L2), Packet (L3), Segment/Datagram (L4), Data (L5–L7).' },
          { term: 'Peer-Layer Communication', definition: 'Logical illusion where Layer N on the sender speaks directly to Layer N on the receiver via matching headers.' },
          { term: 'TCP/IP Suite', definition: 'The RFC-standardized 4-layer protocol architecture (Application, Transport, Internet, Network Access).' },
        ],
        diagramId: 'm05-models',
        diagramCaption: 'Side-by-side mapping between the 7-layer OSI Model and the 4-layer TCP/IP Model.',
        examples: [
          'HTTP/HTTPS runs at Application (TCP/IP) / L7 (OSI), rides over TCP (L4), inside IPv4/IPv6 (L3), over Ethernet (L2/L1).',
          'Ping uses ICMP at Layer 3 (Network / Internet layer) to test host reachability.',
        ],
        advantages: [
          'Modularity: Upgrading Wi-Fi (L1–L2) to Ethernet requires zero changes to HTTP or web browsers (L7).',
          'Troubleshooting isolation: Engineers can test bottom-up (cable → MAC → IP → TCP port → HTTP).',
        ],
        limitations: [
          'OSI is a theoretical reference model—real-world stacks like TLS blur the strict boundary between L5, L6, and L7.',
        ],
        commonMistakes: [
          'Placing IP at Layer 2 or Ethernet MAC addresses at Layer 3.',
          'Thinking TCP/IP is just two protocols (TCP and IP) rather than an entire multi-layer architecture.',
        ],
        importantFacts: [
          'Memory aid bottom-up (L1→L7): "Please Do Not Throw Sausage Pizza Away" (Physical, Data Link, Network, Transport, Session, Presentation, Application).',
          'Some textbooks present a 5-layer hybrid TCP/IP model that splits Physical and Data Link while keeping L5–L7 combined.',
        ],
        knowledgeCheck: {
          id: 'm05-kc1',
          question: 'Which three OSI layers map collectively into the single Application layer of the classic 4-layer TCP/IP model?',
          options: [
            'Physical, Data Link, Network',
            'Network, Transport, Session',
            'Session, Presentation, Application',
            'Transport, Session, Presentation',
          ],
          correctIndex: 2,
          explanation: 'In the 4-layer TCP/IP model, OSI Layers 5 (Session), 6 (Presentation), and 7 (Application) are handled together inside the TCP/IP Application layer.',
        },
      },
    ],
    labTitle: 'Interactive Protocol-Layer Visualiser & Mapper',
    labSummary:
      'Transmit an HTTP or DNS request through the 7-layer stack, inspect every layer’s PDU and protocols, and complete the OSI-to-TCP/IP mapping challenge.',
    assessment: [
      {
        id: 'm05-a1',
        scenario: 'A browser fails to load NexaTech’s internal wiki. You verify physical link LEDs are on, ARP resolves the gateway MAC, and ICMP ping to the wiki server IP succeeds—but TCP port 443 refuses connections.',
        question: 'At which OSI layer is the failure occurring?',
        options: [
          'Layer 1 (Physical)',
          'Layer 2 (Data Link)',
          'Layer 3 (Network)',
          'Layer 4 (Transport) or above (service listening on TCP port 443)',
        ],
        correctIndex: 3,
        hint: 'Link LEDs = L1, ARP/MAC = L2, Ping/IP = L3. Those all succeeded.',
        explanation: 'Because L1, L2, and IP reachability (L3) passed, the blockage is at Layer 4 (TCP port 443 blocked/closed) or the server application listening on that socket.',
        wrongOptionExplanations: [
          'Link LEDs confirm Layer 1 electrical/optical signaling is healthy.',
          'ARP resolution confirms Layer 2 MAC framing works on the local segment.',
          'Successful ICMP ping proves Layer 3 IP routing reaches the server.',
          '',
        ],
      },
      {
        id: 'm05-a2',
        scenario: 'During an architecture review, a junior developer asks which foundational protocols provide process-to-process delivery using 16-bit port numbers.',
        question: 'Which protocol pair belongs exclusively to OSI Layer 4 (Transport)?',
        options: [
          'IPv4 and ICMP',
          'TCP and UDP',
          'Ethernet (802.3) and Wi-Fi (802.11)',
          'HTTP and DNS',
        ],
        correctIndex: 1,
        hint: 'Think about the protocols that use port numbers to multiplex application streams.',
        explanation: 'TCP (connection-oriented, reliable) and UDP (connectionless, low-overhead) are the two foundational Layer 4 Transport protocols.',
        wrongOptionExplanations: [
          'IPv4 and ICMP operate at Layer 3 (Network).',
          '',
          'Ethernet and 802.11 Wi-Fi operate at Layers 1–2.',
          'HTTP and DNS are Layer 7 Application protocols.',
        ],
      },
      {
        id: 'm05-a3',
        scenario: 'A teammate asks which OSI layer handles logical IP addressing and best-path routing across multiple subnets.',
        question: 'Which layer do you identify?',
        options: [
          'Layer 2 — Data Link',
          'Layer 3 — Network',
          'Layer 5 — Session',
          'Layer 6 — Presentation',
        ],
        correctIndex: 1,
        hint: 'Routers operate at this layer using IP packets.',
        explanation: 'Layer 3 (Network) handles logical addressing (IPv4/IPv6) and packet routing across distinct networks.',
        wrongOptionExplanations: [
          'Layer 2 handles physical MAC addressing within a single local link/LAN.',
          '',
          'Layer 5 manages dialog/session state.',
          'Layer 6 handles encoding, compression, and encryption formatting.',
        ],
      },
    ],
  },
  {
    id: 6,
    code: 'M06',
    title: 'The Journey of a Message',
    topic: 'Encapsulation and Decapsulation',
    summary: 'Step through how application data wraps into segments, packets, frames, and bits—and reverses at the destination.',
    difficulty: 'Intermediate',
    xpReward: { lesson: 75, lab: 110, assessment: 120 },
    briefing: {
      companyContext:
        'NexaTech’s API service sends JSON telemetry to Daniel’s monitoring server, but developers are puzzled how a short text string ends up containing MAC addresses, IP addresses, port numbers, and checksums on the wire.',
      currentProblem:
        'A corrupted Ethernet trailer check (FCS) is silently dropping packets on one switch port, and engineers need to visualize where headers and trailers attach.',
      incident:
        'Sarah Chen asks you to walk the junior developers through exact top-down Encapsulation and bottom-up Decapsulation.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'sarah',
      managerInstructions:
        'Run the step-by-step Encapsulation Simulator. Inspect every header and trailer added on the sender side, transmit the bits, and trace decapsulation on the receiver.',
      objectives: [
        'Trace top-down Encapsulation: Data → Segment/Datagram → Packet → Frame → Bits.',
        'Distinguish headers (prepended control info) from trailers (appended error-detection FCS).',
        'Trace bottom-up Decapsulation at the receiving host.',
      ],
      expectedOutcome:
        'Full understanding of nested Protocol Data Units and header/trailer inspection.',
      skillsRequired: ['Encapsulation', 'Decapsulation', 'Headers & Trailers'],
      estimatedTime: '20 min',
    },
    lessons: [
      {
        id: 'm06-l1',
        title: 'Encapsulation & Decapsulation Step by Step',
        definition:
          'Encapsulation is the top-down process where each protocol layer wraps the payload received from the layer above with its own control header (and sometimes trailer). Decapsulation is the bottom-up reverse process at the receiver.',
        simpleExplanation:
          'Imagine putting a letter inside a tracked folder, placing that folder inside a regional shipping box, and placing the box inside a local courier pouch. At the destination, each outer wrapper is checked and peeled off in reverse order.',
        technicalExplanation:
          'During transmission on a TCP/IP host:\n1. Application Layer generates Application Data (e.g., HTTP GET request).\n2. Transport Layer prepends a TCP Header (Source/Dest Ports, Sequence/Ack numbers) creating a Segment—or UDP Header creating a Datagram.\n3. Network Layer prepends an IP Header (Source/Dest IP, TTL, Protocol) creating an IP Packet.\n4. Data Link Layer prepends a Frame Header (Source/Dest MAC, EtherType) AND appends a Frame Check Sequence (FCS) trailer containing a CRC checksum, creating a Frame.\n5. Physical Layer encodes the frame bits into electrical voltages, light pulses, or RF waves.\n\nNote: Actual protocols and headers can vary (e.g., TLS adds crypto records, VLANs add 802.1Q tags, tunneling adds outer IP headers). At the receiver, Layer 1 decodes bits, Layer 2 checks FCS and strips the Ethernet header/trailer, Layer 3 verifies the destination IP and strips the IP header, Layer 4 reassembles ports/segments, and Layer 7 consumes the original data.',
        analogy:
          'Russian nesting dolls—or postal envelopes inside padded mailers inside cargo crates, where each handler reads only their matching label before passing the inner contents upward.',
        terminology: [
          { term: 'Header', definition: 'Control metadata placed BEFORE the payload (addresses, ports, flags, length).' },
          { term: 'Trailer (FCS)', definition: 'Error-detection checksum placed AFTER the Data Link payload so the NIC can verify integrity as bits finish arriving.' },
          { term: 'MTU (Maximum Transmission Unit)', definition: 'Largest Layer 3 packet payload size a link frame can carry (typically 1,500 bytes on standard Ethernet).' },
        ],
        diagramId: 'm06-encapsulation',
        diagramCaption: 'Top-down encapsulation adding L4, L3, and L2 headers/trailer before physical wire transmission.',
        examples: [
          'A 100-byte HTTP request becomes ~154+ bytes on Ethernet after adding a 20-byte TCP header, 20-byte IPv4 header, and 18-byte Ethernet header + FCS trailer.',
        ],
        formulas: [
          'Total Ethernet Frame Size = Ethernet Header (14B) + IP Header (20B min) + TCP Header (20B min) + App Data + FCS Trailer (4B)',
        ],
        workedExamples: [
          {
            title: 'Calculating Minimum Header Overhead',
            steps: [
              'Application message = 64 bytes.',
              'Add minimum TCP header (20 bytes) → 84-byte TCP Segment.',
              'Add minimum IPv4 header (20 bytes) → 104-byte IP Packet.',
              'Add Ethernet II header (14 bytes) + FCS trailer (4 bytes) → 122-byte Ethernet Frame.',
            ],
            result: '122 bytes transmitted (58 bytes of protocol overhead)',
          },
        ],
        advantages: [
          'Each layer stays independent: a router inspects only the Layer 3 IP header without needing to parse HTTP JSON inside.',
        ],
        limitations: [
          'Multiple layers of headers add bandwidth overhead, especially for tiny payloads (sending 1 byte over TCP/IPv4/Ethernet still consumes dozens of header bytes).',
        ],
        commonMistakes: [
          'Thinking intermediate Layer 2 switches modify the IP header—switches only inspect Layer 2 MAC headers, whereas routers rewrite the Layer 2 MAC frame at every hop while preserving the end-to-end IP addresses.',
        ],
        importantFacts: [
          'Data Link is the primary TCP/IP layer that routinely uses BOTH a header and a trailer (FCS) so hardware can calculate CRC while streaming bits.',
        ],
        knowledgeCheck: {
          id: 'm06-kc1',
          question: 'Which layer typically appends a Frame Check Sequence (FCS) trailer after the payload in addition to prepending a header?',
          options: ['Application Layer', 'Transport Layer', 'Network Layer', 'Data Link Layer'],
          correctIndex: 3,
          explanation: 'The Data Link Layer (e.g., Ethernet) appends a 4-byte FCS trailer containing a CRC checksum to detect bit errors introduced on the physical medium.',
        },
      },
    ],
    labTitle: 'Animated Encapsulation & Decapsulation Simulator',
    labSummary:
      'Step forward and backward through sender encapsulation and receiver decapsulation, inspecting every header and trailer field added or stripped.',
    assessment: [
      {
        id: 'm06-a1',
        scenario: 'An application sends a 200-byte query to a database over TCP/IPv4 on an Ethernet LAN.',
        question: 'In what exact sequence is the message encapsulated before hitting the wire?',
        options: [
          'Data → Frame → Packet → Segment → Bits',
          'Data → Segment → Packet → Frame → Bits',
          'Bits → Frame → Packet → Segment → Data',
          'Segment → Data → Frame → Packet → Bits',
        ],
        correctIndex: 1,
        hint: 'Follow top-down order from Layer 7 down to Layer 1.',
        explanation: 'Top-down encapsulation moves from Application Data → Transport Segment → Network Packet → Data-Link Frame → Physical Bits.',
        wrongOptionExplanations: [
          'That reverses the inner headers; L4 Segment comes before L3 Packet and L2 Frame.',
          '',
          'Bits → Frame → Packet → Segment → Data is Decapsulation (receiver side), not Encapsulation.',
          'Transport cannot wrap Data after Data Link.',
        ],
      },
      {
        id: 'm06-a2',
        scenario: 'During reception, a workstation’s Network Interface Card (NIC) detects that the incoming Ethernet FCS checksum does not match the calculated CRC of the frame bytes.',
        question: 'What happens during decapsulation?',
        options: [
          'The NIC forwards the corrupted frame up to HTTP anyway',
          'The Data Link layer discards the damaged frame before passing it to Layer 3',
          'The Physical layer repairs the JSON payload automatically',
          'The Transport layer swaps the Source and Destination MAC addresses',
        ],
        correctIndex: 1,
        hint: 'What is the purpose of the Layer 2 FCS trailer?',
        explanation: 'When FCS verification fails at Layer 2, the NIC drops the corrupted frame immediately so bad bytes do not pollute upper layers; higher protocols like TCP handle retransmission if needed.',
        wrongOptionExplanations: [
          'Ethernet drops frames with invalid FCS rather than delivering corrupted bytes to IP/TCP.',
          '',
          'Layer 1 only converts signals to bits and has no awareness of JSON.',
          'Layer 4 does not operate on MAC addresses.',
        ],
      },
      {
        id: 'm06-a3',
        scenario: 'When a packet crosses a router from NexaTech’s LAN toward a remote server, which addressing fields change at that router hop vs. staying unchanged end-to-end?',
        question: 'Choose the technically accurate statement:',
        options: [
          'Source/Dest IP addresses change at every router hop, while MAC addresses stay constant end-to-end',
          'Data-Link Source/Dest MAC addresses are rewritten for the next hop, while end-to-end Source/Dest IP addresses remain unchanged (assuming no NAT)',
          'TCP port numbers are stripped by switches',
          'Ethernet trailers remain attached inside the remote HTTP server memory',
        ],
        correctIndex: 1,
        hint: 'Remember: MAC addresses have local link scope; IP addresses have end-to-end network scope.',
        explanation: 'Routers decapsulate the incoming L2 frame, inspect L3 IP, and re-encapsulate the IP packet inside a brand-new L2 frame carrying the next hop’s MAC addresses.',
        wrongOptionExplanations: [
          'It is the opposite: MAC addresses change per hop; IP addresses identify original sender and final destination.',
          '',
          'Switches do not strip or alter TCP port numbers.',
          'The receiving NIC strips the Ethernet header and FCS trailer at Layer 2.',
        ],
      },
    ],
  },
  {
    id: 7,
    code: 'M07',
    title: 'Lost in Transmission',
    topic: 'Packets, Frames, Segments and Datagrams',
    summary: 'Inspect live simulated traffic captures to distinguish Ethernet frames, IP packets, TCP segments, and UDP datagrams.',
    difficulty: 'Intermediate',
    xpReward: { lesson: 80, lab: 110, assessment: 120 },
    briefing: {
      companyContext:
        'Daniel Reed captured raw traffic from NexaTech’s core switch because DNS lookups are fast while large file transfers stall intermittently.',
      currentProblem:
        'Junior staff keep referring to every captured entry vaguely as "a packet", confusing Ethernet framing errors with UDP DNS queries and TCP retransmissions.',
      incident:
        'You have been given access to the NexaTech Wire Inspector capture log to classify PDUs accurately and extract real header values.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'daniel',
      managerInstructions:
        'Stop calling everything a "packet" indiscriminately. Inspect each captured frame, isolate its L2 Ethernet header, L3 IP header, and L4 TCP segment or UDP datagram, and solve the capture audit.',
      objectives: [
        'Distinguish TCP Segments, UDP Datagrams, IP Packets, and Ethernet Frames precisely.',
        'Compare TCP connection-oriented reliability against UDP low-overhead delivery.',
        'Inspect source/destination headers and protocol identifiers in captured traffic.',
      ],
      expectedOutcome:
        'Accurate PDU classification and traffic analysis on captured NexaTech wire logs.',
      skillsRequired: ['PDU Terminology', 'TCP vs UDP', 'Packet Inspection'],
      estimatedTime: '20 min',
    },
    lessons: [
      {
        id: 'm07-l1',
        title: 'Frames, Packets, Segments & Datagrams',
        definition:
          'Protocol Data Units (PDUs) carry precise names corresponding to their protocol layer: Ethernet Frame (Layer 2), IP Packet (Layer 3), TCP Segment (Layer 4 reliable stream), and UDP Datagram (Layer 4 connectionless message).',
        simpleExplanation:
          'A Frame travels across one local link using MAC addresses; an IP Packet rides inside it using IP addresses; inside the IP packet sits either a careful TCP Segment (with sequence numbers and ACKs) or a lightweight UDP Datagram.',
        technicalExplanation:
          'Using exact PDU terminology prevents diagnostic ambiguity:\n• Ethernet II Frame (Layer 2): Contains 6-byte Destination MAC, 6-byte Source MAC, 2-byte EtherType (e.g., 0x0800 for IPv4, 0x0806 for ARP, 0x86DD for IPv6), Payload (46–1500 bytes), and 4-byte FCS.\n• IPv4 Packet (Layer 3): Header (min 20 bytes) includes Version, Header Length, Total Length, TTL (Time to Live), Protocol (6 = TCP, 17 = UDP, 1 = ICMP), Source IP, Destination IP.\n• TCP Segment (Layer 4, IP Protocol 6): 20+ byte header with Source/Dest Ports, 32-bit Sequence & Acknowledgment numbers, Flags (SYN, ACK, FIN, RST), and Window Size—providing ordered, reliable delivery via 3-way handshake.\n• UDP Datagram (Layer 4, IP Protocol 17): Compact 8-byte header (Source Port, Dest Port, Length, Checksum) with zero handshake or retransmission—ideal for DNS, VoIP, and streaming.',
        analogy:
          'TCP is registered certified mail with a signed delivery receipt and numbered pages; UDP is dropping a postcard in the mailbox—minimal weight and fastest dispatch, with no receipt.',
        terminology: [
          { term: 'EtherType', definition: '2-byte Layer 2 field identifying which Layer 3 protocol sits inside the frame (0x0800 = IPv4).' },
          { term: 'TCP 3-Way Handshake', definition: 'SYN → SYN-ACK → ACK sequence establishing reliable sequence numbers before data flows.' },
          { term: 'TTL (Time to Live)', definition: '8-bit IPv4 hop counter decremented by 1 at each router to prevent infinite routing loops.' },
        ],
        diagramId: 'm07-pdus',
        diagramCaption: 'Nested wire layout showing Ethernet II Frame enclosing IPv4 Packet enclosing TCP Segment or UDP Datagram.',
        examples: [
          'Port 53 DNS query → UDP Datagram inside IPv4 Packet inside Ethernet Frame.',
          'Port 443 HTTPS API call → TCP Segment inside IPv4 Packet inside Ethernet Frame.',
        ],
        advantages: [
          'TCP guarantees ordered, lossless byte streams.',
          'UDP minimizes header overhead (8 bytes vs 20+ bytes) and avoids handshake or head-of-line blocking latency.',
        ],
        limitations: [
          'TCP handshake and retransmission timers add latency for real-time audio/video.',
          'UDP provides no built-in guarantee against packet loss or out-of-order arrival.',
        ],
        commonMistakes: [
          'Calling a UDP PDU a "TCP segment" or calling an Ethernet Frame an "IP packet".',
          'Forgetting that an Ethernet Frame carries BOTH the IP header and the L4 header inside its payload.',
        ],
        importantFacts: [
          'In the IPv4 header, Protocol = 6 always indicates TCP, while Protocol = 17 indicates UDP.',
          'Standard TCP/UDP port numbers range from 0 to 65535 (0–1023 Well-Known, 1024–49151 Registered, 49152–65535 Ephemeral).',
        ],
        knowledgeCheck: {
          id: 'm07-kc1',
          question: 'You inspect an IPv4 packet whose Protocol field is 17 and whose Layer 4 header is only 8 bytes long (carrying a DNS query on port 53). Which PDU is inside the IP packet?',
          options: ['TCP Segment', 'UDP Datagram', 'Ethernet II Frame', 'ARP Request'],
          correctIndex: 1,
          explanation: 'IP Protocol 17 with an 8-byte header defines a UDP Datagram, standard for lightweight DNS queries.',
        },
      },
    ],
    labTitle: 'NexaTech Wire Packet Inspector',
    labSummary:
      'Filter and inspect captured NexaTech traffic frames, examine L2/L3/L4 header fields, and solve the packet identification challenges.',
    assessment: [
      {
        id: 'm07-a1',
        scenario: 'During a capture, Frame #42 shows EtherType 0x0800, IPv4 Protocol 6, Flags [SYN], and Destination Port 22 (SSH).',
        question: 'Which statement accurately describes the nested PDUs in Frame #42?',
        options: [
          'A UDP Datagram inside an IPv6 Packet',
          'A TCP Segment initiating a 3-way handshake, carried inside an IPv4 Packet inside an Ethernet Frame',
          'An ARP Frame carried inside a TCP Segment',
          'A Layer 1 bit stream without an Ethernet header',
        ],
        correctIndex: 1,
        hint: 'Check EtherType 0x0800 (IPv4), IP Protocol 6 (TCP), and the SYN flag.',
        explanation: 'EtherType 0x0800 identifies IPv4; Protocol 6 identifies TCP; the SYN flag marks step 1 of the TCP 3-way handshake.',
        wrongOptionExplanations: [
          'Protocol 6 is TCP, not UDP, and 0x0800 is IPv4, not IPv6 (0x86DD).',
          '',
          'ARP sits directly inside Ethernet (EtherType 0x0806), never inside TCP.',
          'The presence of EtherType proves an Ethernet Layer 2 header is present.',
        ],
      },
      {
        id: 'm07-a2',
        scenario: 'NexaTech is deploying a real-time internal VoIP intercom system where a 50 ms delay is worse than occasionally dropping a tiny audio sample.',
        question: 'Which Layer 4 protocol should the VoIP audio stream use, and why?',
        options: [
          'TCP, because it pauses playback to retransmit every missed millisecond',
          'UDP, because its 8-byte header and lack of retransmission delays avoid choppy audio stalls',
          'ICMP, because it carries voice payloads',
          'Ethernet FCS, because it substitutes for Layer 4',
        ],
        correctIndex: 1,
        hint: 'Consider why retransmitting stale audio from 200 ms ago hurts real-time voice.',
        explanation: 'Real-time voice and video prefer UDP datagrams so late packets do not stall the live stream via TCP retransmissions.',
        wrongOptionExplanations: [
          'Retransmitting stale audio causes jitter and awkward pauses in live calls.',
          '',
          'ICMP is a network diagnostic/control protocol, not a transport protocol for application streams.',
          'Ethernet FCS is a Layer 2 error check, not a Transport protocol.',
        ],
      },
      {
        id: 'm07-a3',
        scenario: 'A misconfigured test router creates a loop between two interfaces. You inspect an IPv4 packet circling between them.',
        question: 'Which IPv4 header field prevents that packet from looping forever?',
        options: [
          'Source MAC Address',
          'Time to Live (TTL)',
          'TCP Window Size',
          'UDP Checksum',
        ],
        correctIndex: 1,
        hint: 'Each router decrements this counter by 1 before forwarding.',
        explanation: 'Each router decrements TTL by 1; when TTL reaches 0, the router discards the packet and sends an ICMP Time Exceeded message.',
        wrongOptionExplanations: [
          'MAC addresses identify local link interfaces and do not count hops.',
          '',
          'TCP Window Size governs end-to-end flow control.',
          'UDP Checksum detects bit corruption, not routing loops.',
        ],
      },
    ],
  },
  {
    id: 8,
    code: 'M08',
    title: 'Who Are You?',
    topic: 'MAC Addresses',
    summary: 'Trace 48-bit hexadecimal MAC addresses, watch switches dynamically populate CAM tables, and observe unicast vs. broadcast forwarding.',
    difficulty: 'Intermediate',
    xpReward: { lesson: 80, lab: 115, assessment: 120 },
    briefing: {
      companyContext:
        'A duplicate hardware issue surfaced on NexaTech’s Floor 2 access switch, and Maya Patel needs to pinpoint which physical port hosts the rogue workstation.',
      currentProblem:
        'The switch’s forwarding table is empty right after a power cycle, causing initial frames to flood unexpectedly until addresses are learned.',
      incident:
        'Sarah Chen asks you to trace how a Layer 2 switch builds its MAC address table and why unicast differs from FF:FF:FF:FF:FF:FF broadcast.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'maya',
      managerInstructions:
        'Open the Switch CAM Table Simulator. Send frames between NexaTech workstations, watch the switch learn Source MACs per port, and verify unicast vs. unknown-unicast vs. broadcast behavior.',
      objectives: [
        'Decode 48-bit hexadecimal MAC address structure (OUI + Device Identifier).',
        'Distinguish Unicast, Multicast, and Broadcast (FF:FF:FF:FF:FF:FF) MAC addresses.',
        'Simulate switch MAC learning, forwarding, and flooding.',
      ],
      expectedOutcome:
        'Verified switch CAM table population and accurate frame routing predictions.',
      skillsRequired: ['MAC Addressing', 'Switch CAM Table', 'L2 Forwarding vs Flooding'],
      estimatedTime: '20 min',
    },
    lessons: [
      {
        id: 'm08-l1',
        title: '48-Bit MAC Addresses & Switch Learning',
        definition:
          'A Media Access Control (MAC) address is a 48-bit (6-byte) hardware identifier burned into a network interface controller (NIC), written as 12 hexadecimal digits, used at OSI Layer 2 for local frame delivery.',
        simpleExplanation:
          'If an IP address is like your mailing address that changes when you move cities, a MAC address is like the unique serial fingerprint stamped onto your network card at the factory.',
        technicalExplanation:
          'A MAC address contains 48 bits displayed as six colon- or hyphen-separated octets (e.g., 00:1A:2B:3C:4D:5E). The first 24 bits (3 bytes) form the Organizationally Unique Identifier (OUI) assigned by IEEE to the hardware vendor; the last 24 bits are the vendor-assigned NIC identifier.\n\nAddressing modes:\n• Unicast: Targets one specific NIC (LSB of first byte is 0).\n• Multicast: Targets a group of subscribed NICs (LSB of first byte is 1, e.g., 01:00:5E:xx:xx:xx for IPv4 multicast).\n• Broadcast: FF:FF:FF:FF:FF:FF (all 48 bits = 1), delivered to every device in the local broadcast domain.\n\nSwitch Learning Algorithm: When a frame arrives on Port X, the switch ALWAYS learns the **Source MAC → Port X** into its MAC/CAM table. Then it checks the **Destination MAC**: if known on Port Y (and Y ≠ X), it forwards exclusively to Port Y; if unknown or Broadcast, it floods out all ports except Port X.',
        analogy:
          'A receptionist at a coworking desk who notes down who walks in through each door ("Alice came from Door 2"). Once Alice’s door is written down, future envelopes for Alice go straight to Door 2 instead of shouting across every door.',
        terminology: [
          { term: 'OUI (Organizationally Unique Identifier)', definition: 'First 3 bytes (24 bits) of a MAC address identifying the NIC manufacturer.' },
          { term: 'CAM / MAC Address Table', definition: 'High-speed switch lookup table mapping learned MAC addresses to physical switch ports with aging timers.' },
          { term: 'Unknown Unicast Flooding', definition: 'Switch behavior of copying a unicast frame out all other ports when the Destination MAC is not yet in the CAM table.' },
        ],
        diagramId: 'm08-mac-switch',
        diagramCaption: 'Switch learning Source MAC on ingress and selectively forwarding or flooding based on Destination MAC.',
        examples: [
          '00:1B:44:11:3A:B7 → OUI 00:1B:44 (SanDisk/vendor), NIC 11:3A:B7.',
          'ARP "Who has 192.168.1.1?" uses Destination MAC FF:FF:FF:FF:FF:FF so all local hosts inspect the request.',
        ],
        advantages: [
          'Plug-and-play Layer 2 learning: switches populate CAM tables automatically from live frames.',
        ],
        limitations: [
          'MAC addresses are flat (non-hierarchical), so global Internet routing cannot scale on MAC addresses alone—IP addresses are required for hierarchical routing across networks.',
        ],
        commonMistakes: [
          'Thinking a switch learns the *Destination* MAC from an incoming frame—switches ALWAYS learn the **Source MAC** of incoming frames!',
          'Thinking a frame keeps the same Source/Dest MAC across the Internet (MACs only span a single Layer 2 segment).',
        ],
        importantFacts: [
          '48 bits = 12 hex digits = 2^48 ≈ 281 trillion possible MAC addresses.',
          'MAC table entries typically age out after 300 seconds (5 minutes) of inactivity so moved devices do not stay mapped to old ports.',
        ],
        knowledgeCheck: {
          id: 'm08-kc1',
          question: 'A switch with an empty MAC table receives a unicast frame on Port 1 from Source MAC AA:AA:AA:00:00:01 destined for BB:BB:BB:00:00:02. What two actions does the switch perform?',
          options: [
            'Drops the frame and sends an error to Port 1',
            'Learns AA:AA:AA:00:00:01 → Port 1, and floods the frame out all ports except Port 1',
            'Learns BB:BB:BB:00:00:02 → Port 1, and forwards only to Port 1',
            'Rewrites the Destination MAC to FF:FF:FF:FF:FF:FF',
          ],
          correctIndex: 1,
          explanation: 'The switch learns the Source MAC on ingress Port 1, sees the Destination MAC is unknown, and floods the frame out all other active ports.',
        },
      },
    ],
    labTitle: 'Switch CAM Table & Frame Forwarding Simulator',
    labSummary:
      'Send unicast and broadcast frames between 4 NexaTech devices, inspect live CAM table learning, and trace exact port-by-port forwarding paths.',
    assessment: [
      {
        id: 'm08-a1',
        scenario: 'Switch SW-01’s MAC table currently maps: PC-1 (11:11:11:11:11:01) → Port 1, Server-A (44:44:44:44:44:04) → Port 4. PC-2 on Port 2 sends a unicast frame to Server-A.',
        question: 'Which ports receive the frame and what new entry is added to the CAM table?',
        options: [
          'Flooded to Ports 1, 3, 4; no entry added',
          'Forwarded only to Port 4; PC-2’s MAC is learned on Port 2',
          'Forwarded to Ports 1 and 4; Server-A is moved to Port 2',
          'Dropped because PC-2 is not yet in the CAM table',
        ],
        correctIndex: 1,
        hint: 'Source MAC is learned on Port 2, and Destination MAC Server-A is already known on Port 4.',
        explanation: 'The switch records PC-2’s Source MAC on Port 2, looks up Server-A in the CAM table, finds Port 4, and forwards exclusively out Port 4.',
        wrongOptionExplanations: [
          'Server-A is already known in the table, so no flooding occurs.',
          '',
          'Server-A is the destination, not the source arriving on Port 2.',
          'Switches never drop frames simply because the sender is not yet in the CAM table—that is how they learn it.',
        ],
      },
      {
        id: 'm08-a2',
        scenario: 'Maya captures an ARP discovery frame with Destination MAC FF:FF:FF:FF:FF:FF arriving on Switch Port 3.',
        question: 'How does the switch process FF:FF:FF:FF:FF:FF?',
        options: [
          'Forwards it strictly to Port 1',
          'Floods it out all active ports in the VLAN except Port 3',
          'Routes it across the Internet to the ISP',
          'Drops it because FF is invalid hexadecimal',
        ],
        correctIndex: 1,
        hint: 'FF:FF:FF:FF:FF:FF is the Layer 2 broadcast address.',
        explanation: 'FF:FF:FF:FF:FF:FF is the Layer 2 broadcast address, so the switch floods it out every active port on that LAN except the originating port (Port 3).',
        wrongOptionExplanations: [
          'Broadcast frames are never sent to only one port unless only one other port exists.',
          '',
          'Layer 2 broadcasts do not cross Layer 3 routers.',
          'FF is the highest valid 2-digit hexadecimal byte (255 in decimal).',
        ],
      },
      {
        id: 'm08-a3',
        scenario: 'Inspecting NIC labels on new NexaTech laptops, you see 3C:22:FB:9A:12:04 and 3C:22:FB:9A:12:89.',
        question: 'What does the shared prefix 3C:22:FB represent?',
        options: [
          'The subnet mask in hexadecimal',
          'The 24-bit Organizationally Unique Identifier (OUI) of the hardware vendor',
          'The TCP port range assigned by IANA',
          'The Wi-Fi channel frequency',
        ],
        correctIndex: 1,
        hint: 'Recall the two halves of a 48-bit MAC address.',
        explanation: 'The first 3 octets (24 bits) form the IEEE-assigned OUI identifying the manufacturer, while the trailing 3 octets uniquely identify the NIC.',
        wrongOptionExplanations: [
          'Subnet masks are Layer 3 IPv4 constructs, not MAC prefixes.',
          '',
          'TCP ports are 16-bit Layer 4 numbers.',
          'Wi-Fi frequencies are Layer 1 RF bands (2.4 / 5 / 6 GHz).',
        ],
      },
    ],
  },
  {
    id: 9,
    code: 'M09',
    title: 'Find Your Digital Address',
    topic: 'IPv4 Addressing',
    summary: 'Configure 32-bit dotted-decimal IPv4 workstation addresses, resolve conflicts, and master binary-to-decimal octet math.',
    difficulty: 'Intermediate',
    xpReward: { lesson: 85, lab: 120, assessment: 130 },
    briefing: {
      companyContext:
        'NexaTech’s new Engineering pod has four freshly imaged workstations and a file server, all failing to communicate cleanly on the 192.168.10.0/24 LAN.',
      currentProblem:
        'Someone manually typed "192.168.10.300" on one PC, duplicated "192.168.10.20" on two machines, and put the server on a completely different network.',
      incident:
        'Daniel Reed assigned you to audit the workstation IP configurations and build intuition for 32-bit binary octets.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'daniel',
      managerInstructions:
        'Fix every broken IPv4 host configuration in the lab—eliminate invalid octets, resolve IP collisions, align subnet masks—and pass the binary-to-decimal conversion drill.',
      objectives: [
        'Explain 32-bit IPv4 structure, 4 octets, and dotted-decimal notation.',
        'Convert between 8-bit binary octets and decimal values (0–255).',
        'Configure valid, non-conflicting IPv4 addresses and recognize historical address classes.',
      ],
      expectedOutcome:
        'All NexaTech hosts cleanly configured on the same local IPv4 network with zero conflicts.',
      skillsRequired: ['IPv4 Structure', 'Binary Octets', 'Host Configuration'],
      estimatedTime: '20 min',
    },
    lessons: [
      {
        id: 'm09-l1',
        title: '32-Bit IPv4 Structure & Binary Octets',
        definition:
          'An IPv4 address (RFC 791) is a 32-bit logical Layer 3 identifier divided into four 8-bit octets, written in human-readable dotted-decimal notation where each octet ranges from 0 to 255.',
        simpleExplanation:
          'Computers store IPv4 addresses as 32 ones and zeros, but humans read them as four numbers from 0 to 255 separated by dots—like 192.168.10.25.',
        technicalExplanation:
          'Because each octet contains 8 bits, its decimal range spans 00000000 (0) to 11111111 (255). Total possible IPv4 addresses equal 2^32 = 4,294,967,296 (~4.29 billion).\n\nEvery IPv4 address splits into two logical parts defined by its subnet mask:\n1. Network Portion: Identifies which IP network the device belongs to.\n2. Host Portion: Uniquely identifies the specific interface inside that network.\n\nHistorical Classful Context (obsoleted by CIDR in 1993, still referenced for foundational terminology):\n• Class A (1–126): Default /8 (255.0.0.0)\n• Class B (128–191): Default /16 (255.255.0.0)\n• Class C (192–223): Default /24 (255.255.255.0)\n• Class D (224–239): Multicast; Class E (240–255): Experimental.',
        analogy:
          'Like a street address "742 Evergreen Terrace": the street name is the Network portion (shared by neighbors), and the house number is the Host portion (unique per house).',
        terminology: [
          { term: 'Octet', definition: 'An 8-bit byte forming one of the four segments of an IPv4 address (0–255).' },
          { term: 'Dotted-Decimal Notation', definition: 'Representing 32 binary bits as four decimal octets separated by periods.' },
          { term: 'IP Conflict (Duplicate IP)', definition: 'Error caused when two active hosts on the same network claim the identical IPv4 address.' },
        ],
        diagramId: 'm09-ipv4-bits',
        diagramCaption: '32-bit IPv4 layout showing 4 octets, binary positional weights (128..1), and Network vs. Host split.',
        examples: [
          '11000000.10101000.00001010.00010100 = 192.168.10.20',
          '10.25.4.120 with mask 255.255.255.0 → Network: 10.25.4, Host: .120.',
        ],
        formulas: [
          'Bit positional weights in an octet: 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1',
          'Total IPv4 address space = 2^32 = 4,294,967,296',
        ],
        workedExamples: [
          {
            title: 'Converting Binary 10101100 to Decimal',
            steps: [
              'Write positional weights: 128  64  32  16  8  4  2  1',
              'Align binary bits:          1   0   1   0  1  1  0  0',
              'Sum weights where bit = 1: 128 + 32 + 8 + 4 = 172.',
            ],
            result: '10101100₂ = 172₁₀',
          },
        ],
        advantages: [
          'Hierarchical network + host split allows routers to forward traffic toward entire networks without storing 4 billion individual host routes.',
        ],
        limitations: [
          '32-bit address space (~4.3 billion total, fewer usable after reservations) is exhausted globally, driving NAT and IPv6 adoption.',
        ],
        commonMistakes: [
          'Entering an octet > 255 (e.g., 192.168.1.256 is always invalid because 8 bits max out at 255).',
          'Assigning the network ID (.0 on a /24) or broadcast address (.255 on a /24) to a workstation interface.',
        ],
        importantFacts: [
          '127.0.0.1 (127.0.0.0/8) is reserved for local loopback testing and never routed onto physical networks.',
          'Modern networks use CIDR prefixes rather than fixed Class A/B/C boundaries, though class ranges remain important exam and legacy context.',
        ],
        knowledgeCheck: {
          id: 'm09-kc1',
          question: 'What is the decimal value of the 8-bit binary octet 11001010?',
          options: ['192', '202', '210', '224'],
          correctIndex: 1,
          explanation: '128 + 64 + 8 + 2 = 202.',
        },
      },
    ],
    labTitle: 'IPv4 Host Configurator & 8-Bit Binary Converter',
    labSummary:
      'Repair broken workstation IPv4 configurations (octet bounds, duplicates, subnet compatibility) and solve interactive binary-to-decimal octet drills.',
    assessment: [
      {
        id: 'm09-a1',
        scenario: 'Maya tries to assign 192.168.10.260 with mask 255.255.255.0 to a new engineering workstation, and the OS rejects the input.',
        question: 'Why is 192.168.10.260 invalid?',
        options: [
          '192.168 is reserved exclusively for IPv6',
          'Each IPv4 octet is 8 bits, so its maximum decimal value is 255',
          'The third octet cannot be 10',
          'Workstations must always end in .1',
        ],
        correctIndex: 1,
        hint: 'Calculate 2^8 − 1.',
        explanation: 'An 8-bit unsigned integer spans 0 (00000000) through 255 (11111111); 260 cannot fit inside 8 bits.',
        wrongOptionExplanations: [
          '192.168.0.0/16 is a standard IPv4 private block.',
          '',
          '10 is completely valid inside 0–255.',
          '.1 is merely a common convention for the default gateway.',
        ],
      },
      {
        id: 'm09-a2',
        scenario: 'Workstation A has IP 192.168.10.15 / 255.255.255.0. Workstation B is configured as 192.168.20.15 / 255.255.255.0 on the same unmanaged switch.',
        question: 'Why do direct pings between Workstation A and Workstation B fail without a router?',
        options: [
          'They have identical host portions (.15)',
          'Their network portions differ (192.168.10 vs 192.168.20), so each treats the other as a remote network requiring a gateway',
          '255.255.255.0 blocks all Ethernet frames',
          '192.168.20.15 is a loopback address',
        ],
        correctIndex: 1,
        hint: 'Compare the first three octets masked by 255.255.255.0.',
        explanation: 'Under mask 255.255.255.0, the first three octets define the network. 192.168.10 and 192.168.20 are separate logical networks requiring a Layer 3 router to communicate.',
        wrongOptionExplanations: [
          'Having the same host number (.15) on *different* networks is valid; it is only a conflict on the *same* network.',
          '',
          '255.255.255.0 simply defines a /24 mask.',
          'Loopback addresses begin with 127.',
        ],
      },
      {
        id: 'm09-a3',
        scenario: 'Convert the IPv4 address 172.16.0.1’s first two octets to binary.',
        question: 'Which binary representation matches 172.16?',
        options: [
          '10101100.00010000',
          '11000000.10101000',
          '10101010.00001000',
          '00001010.00010000',
        ],
        correctIndex: 0,
        hint: '172 = 128 + 32 + 8 + 4; 16 = 16.',
        explanation: '172 = 10101100₂ (128+32+8+4) and 16 = 00010000₂.',
        wrongOptionExplanations: [
          '',
          '11000000.10101000 equals 192.168.',
          '10101010.00001000 equals 170.8.',
          '00001010.00010000 equals 10.16.',
        ],
      },
    ],
  },
];
