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
    taskScenario: {
      title: 'Internal Web Dashboard Outage Triage',
      description:
        'Developers cannot load NexaTech’s internal HTTPS web dashboard (port 443) from PC-04. During bottom-up testing, you observe: (1) The Cat6 patch cable link LED is green; (2) The local switch knows PC-04’s MAC address and resolves the gateway MAC via ARP; (3) An ICMP ping to the dashboard server’s IP address succeeds in 1 ms; (4) However, opening HTTPS on TCP port 443 returns "Connection Refused". Sarah asks your team to pinpoint the exact OSI and TCP/IP layers involved.',
    },
    assessment: [
      {
        id: 'm05-a1',
        scenario: 'In the scenario, link LEDs are green, MAC/ARP works, and ICMP ping to the server IP succeeds, yet TCP port 443 refuses connections.',
        question: 'Which OSI layer (or above) is where the failure begins?',
        options: [
          'Layer 1 (Physical)',
          'Layer 2 (Data Link)',
          'Layer 3 (Network)',
          'Layer 4 (Transport) or above',
        ],
        correctIndex: 3,
        hint: 'Cable = L1, MAC/ARP = L2, IP Ping = L3. All three passed.',
        explanation: 'Since Layers 1, 2, and 3 all succeeded, the blockage is at Layer 4 (TCP port 443) or the server application listening on that port.',
        wrongOptionExplanations: [
          'Green link LEDs prove Layer 1 physical signaling is healthy.',
          'MAC/ARP resolution proves Layer 2 switching works.',
          'A successful ping proves Layer 3 IP routing reaches the server.',
          '',
        ],
      },
      {
        id: 'm05-a2',
        scenario: 'Your test used ICMP ping to check whether PC-04 could reach the dashboard server’s IP address.',
        question: 'Which OSI layer handles logical IP addressing and ICMP reachability?',
        options: [
          'Layer 2 — Data Link',
          'Layer 3 — Network',
          'Layer 5 — Session',
          'Layer 7 — Application',
        ],
        correctIndex: 1,
        hint: 'Routers operate at this layer using IP addresses.',
        explanation: 'OSI Layer 3 (Network) handles logical IP addressing, routing between networks, and diagnostic protocols like ICMP.',
        wrongOptionExplanations: [
          'Layer 2 handles MAC addresses on a local link.',
          '',
          'Layer 5 manages session dialogs.',
          'Layer 7 serves user applications like HTTP/DNS.',
        ],
      },
      {
        id: 'm05-a3',
        scenario: 'The internal dashboard runs over HTTPS using TCP port 443.',
        question: 'Which two protocols operate at OSI Layer 4 (Transport) using port numbers?',
        options: [
          'IPv4 and ARP',
          'TCP and UDP',
          'Ethernet and Wi-Fi',
          'HTTP and DNS',
        ],
        correctIndex: 1,
        hint: 'One is reliable with handshakes; the other is lightweight and connectionless.',
        explanation: 'TCP and UDP are the two core Transport layer protocols that use 16-bit port numbers to deliver data to the right application process.',
        wrongOptionExplanations: [
          'IPv4 (L3) and ARP (L2/L3 boundary) do not use port numbers.',
          '',
          'Ethernet and Wi-Fi operate at Layers 1–2.',
          'HTTP and DNS are Layer 7 Application protocols.',
        ],
      },
      {
        id: 'm05-a4',
        scenario: 'Sarah asks you to map the dashboard’s HTTP/TLS/Session stack onto the 4-layer TCP/IP model.',
        question: 'Which three OSI layers combine into the single Application layer of the 4-layer TCP/IP model?',
        options: [
          'Physical, Data Link, Network',
          'Network, Transport, Session',
          'Session, Presentation, Application',
          'Data Link, Network, Transport',
        ],
        correctIndex: 2,
        hint: 'Count the top three layers of the 7-layer OSI model (L5, L6, L7).',
        explanation: 'The 4-layer TCP/IP model groups OSI Layers 5 (Session), 6 (Presentation), and 7 (Application) into its top Application layer.',
        wrongOptionExplanations: [
          'Physical and Data Link map to Network Access, and Network maps to Internet.',
          'Network and Transport remain separate layers in TCP/IP.',
          '',
          'Data Link, Network, and Transport map to Network Access, Internet, and Transport.',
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
    taskScenario: {
      title: 'Telemetry Message From Sender to Monitoring Server',
      description:
        'A NexaTech sensor workstation (192.168.10.25) sends a 64-byte JSON status message over TCP/IPv4 to Daniel’s monitoring server (192.168.20.10) across an office router. Before leaving the sensor’s NIC, the message is wrapped with a 20-byte TCP header, a 20-byte IPv4 header, a 14-byte Ethernet header, and a 4-byte Ethernet Frame Check Sequence (FCS) trailer. During a noisy cable test, one frame arrived at the server with a damaged FCS checksum.',
    },
    assessment: [
      {
        id: 'm06-a1',
        scenario: 'The sensor workstation prepares the 64-byte JSON message to send over TCP/IPv4 and Ethernet.',
        question: 'In what exact top-down order is the message encapsulated before hitting the wire?',
        options: [
          'Data → Frame → Packet → Segment → Bits',
          'Data → Segment → Packet → Frame → Bits',
          'Bits → Frame → Packet → Segment → Data',
          'Segment → Data → Frame → Packet → Bits',
        ],
        correctIndex: 1,
        hint: 'Start at Application (Data) and move down through Transport, Network, Data Link, and Physical.',
        explanation: 'Encapsulation wraps Application Data → TCP Segment → IP Packet → Ethernet Frame → Physical Bits.',
        wrongOptionExplanations: [
          'Transport (Segment) wraps data before Network (Packet) and Data Link (Frame).',
          '',
          'Bits → Frame → Packet → Segment → Data is Decapsulation on the receiver.',
          'Transport wraps Data before Data Link wraps Packet.',
        ],
      },
      {
        id: 'm06-a2',
        scenario: 'The message starts as 64 bytes of JSON data and adds a 20B TCP header, 20B IP header, 14B Ethernet header, and 4B FCS trailer.',
        question: 'What is the total Ethernet frame size sent onto the wire?',
        options: ['64 bytes', '104 bytes', '118 bytes', '122 bytes'],
        correctIndex: 3,
        hint: 'Add 64 + 20 + 20 + 14 + 4.',
        explanation: '64 (Data) + 20 (TCP) + 20 (IP) + 14 (Ethernet Header) + 4 (FCS Trailer) = 122 bytes.',
        wrongOptionExplanations: [
          '64 bytes only counts the raw JSON payload without any headers.',
          '104 bytes omits the 18 bytes of Ethernet header and FCS trailer.',
          '118 bytes omits the 4-byte FCS trailer.',
          '',
        ],
      },
      {
        id: 'm06-a3',
        scenario: 'On the noisy cable test, one arriving frame failed the 4-byte FCS checksum check on the monitoring server’s NIC.',
        question: 'What does the server’s Data Link layer do with that corrupted frame?',
        options: [
          'Delivers the corrupted JSON text straight to the monitoring app',
          'Discards the damaged frame before passing it up to IP and TCP',
          'Rewrites the source IP address to fix the error',
          'Converts the frame into a UDP datagram',
        ],
        correctIndex: 1,
        hint: 'Why does Ethernet put an error-check trailer at the end of a frame?',
        explanation: 'When the FCS checksum does not match, the Data Link layer drops the damaged frame immediately so bad bytes do not reach upper layers.',
        wrongOptionExplanations: [
          'Ethernet drops corrupted frames rather than passing garbage bytes upward.',
          '',
          'A Layer 2 NIC cannot repair corrupted bits by changing an IP.',
          'TCP vs UDP is decided by the sender’s Transport layer, not FCS.',
        ],
      },
      {
        id: 'm06-a4',
        scenario: 'Because 192.168.10.25 and 192.168.20.10 are on different subnets, the frame passes through an office router.',
        question: 'Which addresses stay the same end-to-end vs. getting rewritten at the router?',
        options: [
          'IP addresses stay the same end-to-end; MAC addresses are rewritten for the next hop',
          'MAC addresses stay the same end-to-end; IP addresses change at every router',
          'Both IP and MAC addresses are stripped permanently at the router',
          'TCP ports change at every switch',
        ],
        correctIndex: 0,
        hint: 'MAC addresses work on one local link; IP addresses work end-to-end.',
        explanation: 'The router keeps the original Source and Destination IP addresses (assuming no NAT) and wraps the packet in a new Ethernet frame with the next hop’s MAC addresses.',
        wrongOptionExplanations: [
          '',
          'It is the reverse: MACs are local per hop, while IPs are end-to-end.',
          'Routers need the IP header intact to route the packet to 192.168.20.10.',
          'Switches do not alter TCP port numbers.',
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
    taskScenario: {
      title: 'Core Switch Traffic Capture Audit',
      description:
        'Daniel captured three traffic entries on NexaTech’s core switch: Entry #1 is a DNS lookup using IPv4 Protocol 17 with an 8-byte Layer 4 header to port 53; Entry #2 is a remote SSH login using EtherType 0x0800, IPv4 Protocol 6, and a [SYN] flag to port 22; Entry #3 is a live voice call on the office VoIP intercom. Meanwhile, a lab packet stuck between two test routers has its TTL counter dropping by 1 at every hop.',
    },
    assessment: [
      {
        id: 'm07-a1',
        scenario: 'Capture Entry #1 shows IPv4 Protocol 17 and a compact 8-byte Layer 4 header carrying a DNS query to port 53.',
        question: 'Which Layer 4 Protocol Data Unit (PDU) is inside Entry #1?',
        options: ['TCP Segment', 'UDP Datagram', 'Ethernet Frame', 'ARP Request'],
        correctIndex: 1,
        hint: 'Protocol 17 and an 8-byte header with no handshake belong to UDP.',
        explanation: 'IPv4 Protocol 17 identifies UDP, whose lightweight 8-byte Layer 4 PDU is called a UDP Datagram.',
        wrongOptionExplanations: [
          'TCP uses Protocol 6 and has at least a 20-byte header.',
          '',
          'An Ethernet Frame is Layer 2, outside the IPv4 packet.',
          'ARP sits directly inside Ethernet, not inside IPv4.',
        ],
      },
      {
        id: 'm07-a2',
        scenario: 'Capture Entry #2 shows EtherType 0x0800, IPv4 Protocol 6, and a [SYN] flag to port 22 (SSH).',
        question: 'What is happening in Entry #2?',
        options: [
          'A TCP Segment is starting a 3-way handshake inside an IPv4 Packet',
          'A UDP Datagram is streaming audio over IPv6',
          'An Ethernet FCS error is dropping the connection',
          'A switch is broadcasting an ARP request',
        ],
        correctIndex: 0,
        hint: '0x0800 = IPv4, Protocol 6 = TCP, and SYN starts the handshake.',
        explanation: 'Protocol 6 is TCP, and the SYN flag marks the first step of TCP’s reliable 3-way handshake inside an IPv4 packet.',
        wrongOptionExplanations: [
          '',
          'Protocol 6 is TCP (not UDP) and 0x0800 is IPv4 (not IPv6).',
          'The capture shows a valid SYN handshake segment, not an FCS error.',
          'ARP uses EtherType 0x0806, not IPv4 Protocol 6.',
        ],
      },
      {
        id: 'm07-a3',
        scenario: 'Capture Entry #3 carries real-time audio for NexaTech’s VoIP intercom where low delay matters more than replaying a missed 20 ms sound clip.',
        question: 'Which Layer 4 protocol is best suited for live VoIP audio, and why?',
        options: [
          'TCP, because it pauses live speech to retransmit every lost packet',
          'UDP, because its 8-byte header and lack of retransmission stalls keep live voice smooth',
          'ICMP, because it carries microphone audio',
          'ARP, because it translates voice to MAC addresses',
        ],
        correctIndex: 1,
        hint: 'Real-time voice prefers minimal delay over waiting for old retransmissions.',
        explanation: 'Live voice and video rely on UDP datagrams so tiny packet drops do not stall the conversation waiting for TCP retransmissions.',
        wrongOptionExplanations: [
          'Pausing to retransmit stale audio creates noticeable choppy delays.',
          '',
          'ICMP is for diagnostics like ping, not audio streams.',
          'ARP resolves IP-to-MAC addresses, not voice streams.',
        ],
      },
      {
        id: 'm07-a4',
        scenario: 'A misconfigured test packet loops between two lab routers while its TTL field counts down at each hop.',
        question: 'What happens when the IPv4 TTL (Time to Live) counter reaches 0?',
        options: [
          'The router discards the packet so it cannot loop forever',
          'The router resets TTL back to 255 and keeps forwarding',
          'The packet converts from IPv4 into Ethernet automatically',
          'The switch doubles the bandwidth',
        ],
        correctIndex: 0,
        hint: 'TTL exists specifically to stop infinite routing loops.',
        explanation: 'Each router decreases TTL by 1; once TTL hits 0, the router drops the packet and sends an ICMP Time Exceeded message.',
        wrongOptionExplanations: [
          '',
          'Routers decrement TTL and drop at 0—they never reset it back up.',
          'IPv4 packets already ride inside Ethernet frames; TTL only limits hop count.',
          'TTL has nothing to do with link bandwidth.',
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
    taskScenario: {
      title: 'Floor-2 Switch CAM Table Reboot Trace',
      description:
        'Floor-2 access switch SW-02 just rebooted, so its CAM (MAC address) table starts empty. Four devices are plugged in: Port 1 → PC-1 (MAC 3C:22:FB:00:00:01), Port 2 → PC-2 (MAC 3C:22:FB:00:00:02), Port 3 → Printer (MAC AA:BB:CC:00:00:03), and Port 4 → Server-A (MAC DD:EE:FF:00:00:04). First, PC-1 sends a unicast frame to Server-A. Next, Server-A replies with a unicast frame back to PC-1. Finally, PC-2 sends an ARP discovery frame addressed to FF:FF:FF:FF:FF:FF.',
    },
    assessment: [
      {
        id: 'm08-a1',
        scenario: 'SW-02 starts with an empty CAM table. PC-1 (on Port 1) sends the very first unicast frame to Server-A.',
        question: 'What two actions does SW-02 perform upon receiving this frame?',
        options: [
          'Learns PC-1’s MAC on Port 1, and floods the frame out Ports 2, 3, and 4',
          'Drops the frame because Server-A is not in the table yet',
          'Learns Server-A’s MAC on Port 1, and sends only to Port 1',
          'Sends an email alert to the ISP',
        ],
        correctIndex: 0,
        hint: 'Switches learn the Source MAC on the incoming port, and flood if the Destination MAC is unknown.',
        explanation: 'SW-02 records PC-1’s Source MAC on Port 1. Because Server-A’s port is still unknown, SW-02 floods the frame out all other ports (2, 3, and 4).',
        wrongOptionExplanations: [
          '',
          'Switches flood unknown unicast frames rather than dropping them.',
          'Switches learn the Source MAC (PC-1), not the Destination MAC (Server-A).',
          'Switches forward Layer 2 frames locally and do not send ISP emails.',
        ],
      },
      {
        id: 'm08-a2',
        scenario: 'Next, Server-A (on Port 4) sends a unicast reply back to PC-1 (already learned on Port 1).',
        question: 'Which ports receive Server-A’s reply, and what new entry does SW-02 learn?',
        options: [
          'Flooded to Ports 1, 2, and 3; nothing new learned',
          'Forwarded only to Port 1; Server-A’s MAC is learned on Port 4',
          'Forwarded only to Port 2; PC-2 is learned on Port 4',
          'Dropped until PC-1 sends an ARP reply',
        ],
        correctIndex: 1,
        hint: 'PC-1 is already known on Port 1, and Server-A just arrived on Port 4.',
        explanation: 'SW-02 learns Server-A’s Source MAC on Port 4 and forwards the reply strictly out Port 1 where PC-1 lives.',
        wrongOptionExplanations: [
          'PC-1 is already in the CAM table on Port 1, so no flooding happens.',
          '',
          'The reply is addressed to PC-1 (Port 1), not PC-2.',
          'PC-1’s MAC is already learned on Port 1.',
        ],
      },
      {
        id: 'm08-a3',
        scenario: 'Finally, PC-2 (on Port 2) sends an ARP frame with Destination MAC FF:FF:FF:FF:FF:FF.',
        question: 'How does SW-02 handle FF:FF:FF:FF:FF:FF?',
        options: [
          'Sends it strictly to Port 4',
          'Floods it out all other active ports (Ports 1, 3, and 4)',
          'Blocks it because FF is not valid hex',
          'Forwards it out across the Internet',
        ],
        correctIndex: 1,
        hint: 'FF:FF:FF:FF:FF:FF is the 48-bit Layer 2 Broadcast address.',
        explanation: 'FF:FF:FF:FF:FF:FF is the Layer 2 broadcast MAC address, so SW-02 floods it to every port in the LAN except Port 2.',
        wrongOptionExplanations: [
          'Broadcast frames go to all other ports in the LAN, not just one port.',
          '',
          'FF is valid hexadecimal (255 in decimal).',
          'Layer 2 broadcasts stop at routers and do not cross the Internet.',
        ],
      },
      {
        id: 'm08-a4',
        scenario: 'Notice PC-1 (3C:22:FB:00:00:01) and PC-2 (3C:22:FB:00:00:02) share the first 3 octets: 3C:22:FB.',
        question: 'What does the first 24-bit half (3C:22:FB) of a MAC address identify?',
        options: [
          'The subnet mask',
          'The NIC manufacturer’s OUI (Organizationally Unique Identifier)',
          'The TCP port number',
          'The Wi-Fi password hash',
        ],
        correctIndex: 1,
        hint: 'A 48-bit MAC splits into 24 bits for vendor + 24 bits for device.',
        explanation: 'The first 3 bytes (24 bits) are the IEEE-assigned OUI identifying the hardware vendor (e.g., Apple/Dell/Intel).',
        wrongOptionExplanations: [
          'Subnet masks are Layer 3 IPv4 settings.',
          '',
          'TCP ports are 16-bit Layer 4 numbers.',
          'MAC addresses are hardware identifiers, not password hashes.',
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
    taskScenario: {
      title: 'Engineering Pod IPv4 Audit',
      description:
        'Daniel is setting up four workstations on the 192.168.10.0 / 255.255.255.0 LAN, where the default gateway is 192.168.10.1. During inspection, you find four issues: (1) PC-1 was typed in as 192.168.10.280; (2) PC-2 and PC-3 were both configured with 192.168.10.20; (3) PC-4 was given 192.168.20.15 / 255.255.255.0 on the same unmanaged switch; and (4) A binary test sheet asks for the decimal value of the octet 11000000.',
    },
    assessment: [
      {
        id: 'm09-a1',
        scenario: 'PC-1 was entered as 192.168.10.280 and immediately rejected by the operating system.',
        question: 'Why is 192.168.10.280 not a valid IPv4 address?',
        options: [
          'Each 8-bit IPv4 octet only ranges from 0 to 255',
          'The third octet must always be 0',
          '192.168 is only allowed for printers',
          'IPv4 addresses contain 6 octets, not 4',
        ],
        correctIndex: 0,
        hint: 'Check the maximum number you can store in 8 binary bits (2^8 − 1).',
        explanation: 'Every IPv4 octet is 8 bits long, so its valid decimal range is 0 through 255. Any value above 255 is invalid.',
        wrongOptionExplanations: [
          '',
          '10 is completely valid inside 0–255.',
          '192.168.0.0/16 is used for any host on private networks.',
          'IPv4 addresses consist of 4 octets (32 bits total).',
        ],
      },
      {
        id: 'm09-a2',
        scenario: 'Both PC-2 and PC-3 on the same LAN are configured with the exact same IPv4 address: 192.168.10.20.',
        question: 'What problem does this cause on the network?',
        options: [
          'An IP conflict—two devices on the same LAN cannot share the same IP address',
          'Double bandwidth for both PCs',
          'Automatic IPv6 upgrade',
          'The switch deletes its CAM table every minute',
        ],
        correctIndex: 0,
        hint: 'Think of two houses on the same street having the exact same house number.',
        explanation: 'Every host on the same IP network must have a unique IPv4 address; duplicates cause an IP conflict and intermittent packet drops.',
        wrongOptionExplanations: [
          '',
          'Duplicate IPs break delivery rather than increasing speed.',
          'IP conflicts do not convert hosts to IPv6.',
          'IP conflicts happen at Layer 3/ARP, not by erasing switch CAM tables.',
        ],
      },
      {
        id: 'm09-a3',
        scenario: 'PC-4 has 192.168.20.15 / 255.255.255.0 on the same switch as PC-2 (192.168.10.20 / 255.255.255.0).',
        question: 'Why cannot PC-2 ping PC-4 directly through the Layer 2 switch without a router?',
        options: [
          'Mask 255.255.255.0 puts them on two different networks (192.168.10 vs 192.168.20), which requires a router',
          'Workstations ending in .15 cannot be pinged',
          '255.255.255.0 blocks all ICMP traffic',
          'PC-4 needs a Hub instead of a Switch',
        ],
        correctIndex: 0,
        hint: 'Compare the network portion (first 3 octets) under 255.255.255.0.',
        explanation: 'Under 255.255.255.0, 192.168.10 and 192.168.20 are different IP networks, so traffic between them must pass through a Layer 3 router.',
        wrongOptionExplanations: [
          '',
          '.15 is a perfectly valid host ID.',
          '255.255.255.0 is a subnet mask, not a firewall rule.',
          'A Hub cannot route between different IP networks either.',
        ],
      },
      {
        id: 'm09-a4',
        scenario: 'On the binary check sheet, you need to convert the first octet 11000000₂ into decimal.',
        question: 'What decimal number equals 11000000 in 8-bit binary?',
        options: ['128', '172', '192', '224'],
        correctIndex: 2,
        hint: 'Add the two leftmost bit weights: 128 + 64.',
        explanation: 'In 8-bit binary, the top two bits are worth 128 and 64: 128 + 64 = 192.',
        wrongOptionExplanations: [
          '128 is 10000000.',
          '172 is 10101100.',
          '',
          '224 is 11100000.',
        ],
      },
    ],
  },
];
