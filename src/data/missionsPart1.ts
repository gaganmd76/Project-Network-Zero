import { MissionDefinition } from '../types/network';

export const MISSIONS_PART_1: MissionDefinition[] = [
  {
    id: 1,
    code: 'M01',
    title: 'The Disconnected Company',
    topic: 'Introduction to Computer Networks',
    summary: 'Establish NexaTech’s first workstation-to-workstation communication link and verify protocol alignment.',
    difficulty: 'Beginner',
    xpReward: { lesson: 60, lab: 80, assessment: 100 },
    briefing: {
      companyContext:
        'NexaTech just moved into Suite 401 with six new workstations and a shared build server, yet every computer currently operates as an isolated island.',
      currentProblem:
        'Engineers are walking across the room with USB flash drives to share source files and print invoices. Version conflicts happen hourly.',
      incident:
        'Daniel Reed attempted to wire two desks directly, but the test ping failed because one interface lacked an active protocol configuration.',
      yourRole: 'Junior Network Engineer (Day 1 Onboarding)',
      leadCharacter: 'alex',
      managerInstructions:
        'Welcome to NexaTech. Before we buy racks of enterprise gear, verify the fundamentals: connect two workstations over a valid medium, align their communication protocol, and demonstrate a reliable message exchange.',
      objectives: [
        'Identify the five essential elements of data communication (sender, receiver, message, medium, protocol).',
        'Compare Peer-to-Peer and Client-Server network architectures.',
        'Evaluate network performance using bandwidth, throughput, and latency.',
        'Establish a working two-node link in the Point-to-Point Link Lab.',
      ],
      expectedOutcome:
        'Two NexaTech workstations exchange verified messages over a physical medium with zero protocol mismatches.',
      skillsRequired: ['Data Communication', 'Network Architecture', 'Performance Metrics'],
      estimatedTime: '15 min',
    },
    lessons: [
      {
        id: 'm01-l1',
        title: 'Anatomy of a Computer Network',
        definition:
          'A computer network is an interconnection of two or more autonomous computing devices capable of exchanging data and sharing resources over wired or wireless transmission media using agreed communication protocols.',
        simpleExplanation:
          'Instead of copying files onto a USB drive and carrying them across the office, a network creates an electronic highway so computers can send messages directly to each other in milliseconds.',
        technicalExplanation:
          'Every data communication exchange requires five fundamental components: (1) Sender (source host encoding bits onto a channel), (2) Receiver (destination host decoding signals), (3) Message (payload data), (4) Transmission Medium (copper twisted-pair, optical fiber, or RF spectrum), and (5) Protocol (formal rules governing syntax, semantics, and timing). Without shared protocol rules, raw electrical pulses or light flashes carry no structured meaning.',
        analogy:
          'Think of two engineers speaking over a walkie-talkie: the speakers are sender and receiver, air/radio waves are the medium, the spoken words are the message, and agreeing to speak English and say "Over" when finished is the protocol.',
        terminology: [
          { term: 'Node / Host', definition: 'Any addressable device connected to a network capable of sending, receiving, or forwarding data.' },
          { term: 'Transmission Medium', definition: 'The physical pathway (Cat6 copper, single-mode fiber, Wi-Fi radio waves) carrying signals.' },
          { term: 'Protocol', definition: 'A formal specification defining message format, order of exchange, and error handling.' },
          { term: 'Bandwidth vs. Throughput', definition: 'Bandwidth is theoretical link capacity (bps); throughput is the actual measured rate of successful data delivery.' },
        ],
        diagramId: 'm01-communication',
        diagramCaption: 'Five-component data communication model between Sender and Receiver.',
        examples: [
          'Two workstations linked via Cat6 Ethernet exchanging an engineering schematic.',
          'A laptop downloading a build artifact from an internal file server over 802.11ax Wi-Fi.',
        ],
        formulas: [
          'Transmission Delay (T_trans) = Message Size (bits) / Link Bandwidth (bps)',
          'Propagation Delay (T_prop) = Link Distance (m) / Signal Speed (m/s)',
        ],
        workedExamples: [
          {
            title: 'Calculating File Transmission Time',
            steps: [
              'Suppose NexaTech transfers a 10 MB (80,000,000 bits) CAD archive over a 100 Mbps (100,000,000 bps) Ethernet link.',
              'Convert Megabytes to bits: 10 MB × 8 bits/byte × 1,000,000 = 80,000,000 bits.',
              'Divide by link bandwidth: 80,000,000 / 100,000,000 = 0.8 seconds (excluding protocol overhead and propagation delay).',
            ],
            result: '0.80 seconds minimum transmission time',
          },
        ],
        advantages: [
          'Instant resource sharing (files, printers, databases) without physical media.',
          'Centralized backup and version control across teams.',
          'Scalable collaboration between local and remote offices.',
        ],
        limitations: [
          'Requires upfront cabling, hardware, and protocol configuration.',
          'Shared networks introduce security attack surfaces requiring access control.',
        ],
        commonMistakes: [
          'Confusing bandwidth (maximum rated capacity) with throughput (actual observed speed after congestion and overhead).',
          'Assuming plugging in a cable alone enables communication without matching Layer 2/3 protocols.',
        ],
        importantFacts: [
          'Latency (RTT) measures round-trip travel time, whereas jitter measures variation in packet arrival intervals.',
          'In copper and fiber, signals propagate at roughly 2 × 10^8 meters/second (~two-thirds the speed of light in vacuum).',
        ],
        knowledgeCheck: {
          id: 'm01-kc1',
          question: 'Two NexaTech workstations are physically wired with tested Cat6 cable, yet neither understands the incoming bit stream. Which essential component is missing or mismatched?',
          options: [
            'Transmission medium',
            'Communication protocol',
            'Physical sender hardware',
            'Electrical power outlet',
          ],
          correctIndex: 1,
          explanation: 'A tested Cat6 cable already provides the transmission medium. Understanding the bit stream requires a shared communication protocol defining syntax and timing.',
        },
      },
      {
        id: 'm01-l2',
        title: 'Peer-to-Peer vs. Client-Server Architecture',
        definition:
          'Network architecture defines how roles and responsibilities are distributed between communicating hosts—primarily categorized into Peer-to-Peer (P2P) and Client-Server models.',
        simpleExplanation:
          'In Peer-to-Peer, every computer acts as both requester and provider equally. In Client-Server, dedicated servers hold centralized files and services while employee laptops act as clients requesting them.',
        technicalExplanation:
          'In a Peer-to-Peer architecture, nodes operate symmetrically without centralized administration; each host manages its own permissions and storage, making it inexpensive for small workgroups (≤10 hosts) but difficult to secure or scale. In a Client-Server architecture, always-on server processes listen on well-known ports, authenticate clients, enforce centralized policies, and deliver consistent state across hundreds or thousands of endpoints.',
        analogy:
          'P2P is a potluck dinner where every guest brings and serves food directly to each other. Client-Server is a restaurant where diners (clients) place orders with a dedicated kitchen (server).',
        terminology: [
          { term: 'Client', definition: 'An endpoint process that initiates requests for data or services.' },
          { term: 'Server', definition: 'A dedicated host or daemon listening continuously to fulfill incoming client requests.' },
          { term: 'Single Point of Failure', definition: 'A component whose failure halts the entire service unless redundancy is added.' },
        ],
        diagramId: 'm01-architecture',
        diagramCaption: 'Comparison of symmetric Peer-to-Peer links vs. centralized Client-Server requests.',
        examples: [
          'Two laptops sharing a design folder directly over a local link (Peer-to-Peer).',
          'All NexaTech staff authenticating against a central identity and Git server (Client-Server).',
        ],
        advantages: [
          'P2P: Zero server hardware cost and quick setup for two-device tests.',
          'Client-Server: Centralized security, backups, access control, and high scalability.',
        ],
        limitations: [
          'P2P: Decentralized security, inconsistent availability when peers power off.',
          'Client-Server: Higher hardware cost and potential bottleneck or single point of failure without redundancy.',
        ],
        commonMistakes: [
          'Assuming Client-Server refers to physical hardware shape rather than logical software roles (a workstation can run server software).',
        ],
        importantFacts: [
          'Enterprise networks like NexaTech combine both models internally but rely on Client-Server for core identity, DNS, and file storage.',
        ],
        knowledgeCheck: {
          id: 'm01-kc2',
          question: 'Why does NexaTech plan to transition from ad-hoc file sharing between laptops to a dedicated repository server as the team grows to 40 engineers?',
          options: [
            'Client-Server networks require no cabling or IP protocols',
            'Client-Server provides centralized backups, access control, and consistent availability',
            'Peer-to-Peer networks cannot transmit files larger than 1 MB',
            'Client-Server eliminates latency completely',
          ],
          correctIndex: 1,
          explanation: 'As headcount grows, centralized administration, consistent uptime, and unified permissions make Client-Server essential.',
        },
      },
    ],
    labTitle: 'Point-to-Point Link Lab',
    labSummary:
      'Select two NexaTech nodes, choose a valid physical medium, configure matching communication protocols, and transmit test packets to inspect throughput and delivery.',
    assessment: [
      {
        id: 'm01-a1',
        scenario: 'Maya Patel plugged an engineering laptop into a test bench PC using a verified Ethernet patch cable. Link lights are solid green, yet the messaging utility shows "Protocol Unrecognized".',
        question: 'Which layer of communication requirement failed in this scenario?',
        options: [
          'Transmission medium integrity',
          'Shared communication protocol rules',
          'Signal propagation speed',
          'Physical connector form factor',
        ],
        correctIndex: 1,
        hint: 'Green link lights indicate the physical cable and electrical signaling are intact.',
        explanation: 'Physical link lights prove the medium works. "Protocol Unrecognized" means the sender and receiver do not agree on the rules for formatting and interpreting messages.',
        wrongOptionExplanations: [
          'Solid green link lights confirm the cable medium is electrically functional.',
          '',
          'Propagation speed affects delay, not whether a protocol syntax is understood.',
          'If the connector did not match, it could not link up with solid green LEDs.',
        ],
      },
      {
        id: 'm01-a2',
        scenario: 'Daniel Reed is comparing two links: Link A is rated at 1 Gbps bandwidth and delivers 640 Mbps during peak backup; Link B is rated at 100 Mbps and delivers 92 Mbps.',
        question: 'Which statement accurately describes Link A’s performance?',
        options: [
          'Link A has 1 Gbps throughput and 640 Mbps bandwidth',
          'Link A has 1 Gbps theoretical bandwidth and 640 Mbps measured throughput',
          'Link A has lower bandwidth than Link B because utilization is 64%',
          'Throughput and bandwidth are identical metrics in Ethernet',
        ],
        correctIndex: 1,
        hint: 'Bandwidth is the maximum rated capacity of the pipe; throughput is what actually gets delivered.',
        explanation: 'Bandwidth is the theoretical ceiling (1 Gbps), whereas throughput (640 Mbps) is the actual sustained rate observed after congestion and framing overhead.',
        wrongOptionExplanations: [
          'You reversed the terms: 1 Gbps is the rated bandwidth, and 640 Mbps is the observed throughput.',
          '',
          '1 Gbps (1,000 Mbps) is still 10× higher bandwidth than 100 Mbps regardless of percentage utilization.',
          'Bandwidth is capacity; throughput is actual transfer rate under real conditions.',
        ],
      },
      {
        id: 'm01-a3',
        scenario: 'NexaTech currently has 30 engineers who need nightly automated backups, role-based folder permissions, and single sign-on authentication.',
        question: 'Which network architecture is most appropriate for this requirement?',
        options: [
          'Pure Peer-to-Peer without centralized administration',
          'Client-Server architecture with dedicated authentication and storage servers',
          'Disconnected sneaker-net USB transfer',
          'Unstructured point-to-point serial cables',
        ],
        correctIndex: 1,
        hint: 'Consider which model centralizes backups and security policies.',
        explanation: 'Client-Server architecture centralizes authentication, access control, and backups, avoiding inconsistent state across 30 separate machines.',
        wrongOptionExplanations: [
          'Peer-to-Peer lacks centralized identity and backup enforcement at 30-user scale.',
          '',
          'Manual USB transfers do not provide networked single sign-on or automated backups.',
          'Point-to-point serial links do not scale to 30 users sharing central services.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'M02',
    title: 'Expanding the Empire',
    topic: 'LAN, WAN, MAN and PAN',
    summary: 'Classify NexaTech’s personal peripherals, HQ office floor, metro campus link, and international branch connectivity.',
    difficulty: 'Beginner',
    xpReward: { lesson: 60, lab: 80, assessment: 100 },
    briefing: {
      companyContext:
        'Six months later, NexaTech has grown rapidly. Engineers use wireless headsets at their desks, occupy an entire office floor, lease a data vault across town, and just opened a branch office in London.',
      currentProblem:
        'Procurement ordered identical Ethernet switches for every link—including the 5,500 km transatlantic connection—without understanding geographic network classifications.',
      incident:
        'Alex Morgan froze hardware purchasing until you classify each deployment into PAN, LAN, MAN, or WAN and specify the right connectivity scope.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'alex',
      managerInstructions:
        'Map out every geographic scale NexaTech operates across. Match each real-world scenario to PAN, LAN, MAN, or WAN so our procurement team stops ordering short-range office gear for city-wide and global links.',
      objectives: [
        'Distinguish PAN, LAN, MAN, and WAN by coverage radius, ownership, and typical technologies.',
        'Compare speed, latency, and cost trade-offs across each network scope.',
        'Assign correct network classifications to NexaTech’s real-world deployments.',
      ],
      expectedOutcome:
        'A verified geographic architecture blueprint covering desk peripherals up to global branch links.',
      skillsRequired: ['PAN / LAN / MAN / WAN', 'Coverage Analysis', 'WAN Technologies'],
      estimatedTime: '15 min',
    },
    lessons: [
      {
        id: 'm02-l1',
        title: 'Network Classification by Geographic Scope',
        definition:
          'Networks are classified by physical coverage footprint and administrative control into Personal Area Networks (PAN), Local Area Networks (LAN), Metropolitan Area Networks (MAN), and Wide Area Networks (WAN).',
        simpleExplanation:
          'PAN covers the bubble around one person (~10 m), LAN covers a room or building, MAN spans a city or multi-building metro campus, and WAN connects cities, countries, or continents.',
        technicalExplanation:
          'Coverage scale directly dictates physical layer technology, ownership, and latency. PANs (IEEE 802.15.1 Bluetooth, USB, NFC) operate within ~1–10 meters at low power. LANs (IEEE 802.3 Ethernet, IEEE 802.11 Wi-Fi) are privately owned, span up to a few hundred meters or a building complex, and deliver 1–40 Gbps at sub-millisecond latency. MANs span 5–50 km across a metropolitan area using Metro Ethernet or dark fiber rings. WANs span >50 km to global distances, rely on leased ISP/carrier circuits (MPLS, SD-WAN, submarine fiber), and exhibit higher propagation latency.',
        analogy:
          'PAN is whispering to someone beside you; LAN is talking across your house; MAN is the city subway network; WAN is international air travel connecting continents.',
        terminology: [
          { term: 'PAN (Personal Area Network)', definition: 'Short-range (~1–10 m) network linking personal devices around one user (Bluetooth, USB-C).' },
          { term: 'LAN (Local Area Network)', definition: 'Privately managed high-speed network inside an office, floor, or single building.' },
          { term: 'MAN (Metropolitan Area Network)', definition: 'City-scale network (~5–50 km) interconnecting buildings or campuses within one metro area.' },
          { term: 'WAN (Wide Area Network)', definition: 'Long-haul network spanning regions or countries via telecommunication service providers.' },
        ],
        diagramId: 'm02-scopes',
        diagramCaption: 'Concentric geographic scope from 10 m PAN to global WAN.',
        examples: [
          'PAN: Sarah’s Bluetooth noise-cancelling headset paired to her workstation.',
          'LAN: 45 workstations and local printers wired into Suite 401 switches.',
          'MAN: Metro fiber ring linking NexaTech HQ downtown to its disaster-recovery vault 12 km away.',
          'WAN: Leased carrier tunnel linking New York HQ to the London engineering office.',
        ],
        advantages: [
          'Classifying by scope prevents misapplying short-range protocols (like raw Cat6 Ethernet, max 100 m) to city or global distances.',
        ],
        limitations: [
          'As geographic scope widens (PAN → WAN), private ownership gives way to leased carrier circuits, raising cost per Mbps and propagation latency.',
        ],
        commonMistakes: [
          'Calling the entire Internet a single "big LAN" instead of a global internetwork of interconnected WANs and LANs.',
          'Forgetting that copper twisted-pair Ethernet (Cat6) has a standard 100-meter maximum channel length.',
        ],
        importantFacts: [
          'Cat6 copper Ethernet segments are limited to 100 meters per run; beyond that, fiber optics or carrier WAN circuits are required.',
          'Organizations own their LAN infrastructure completely, whereas WAN circuits are almost always leased from telecom carriers.',
        ],
        knowledgeCheck: {
          id: 'm02-kc1',
          question: 'NexaTech connects its downtown headquarters to a backup data center 18 km across the same city using leased Metro Ethernet fiber. Which classification best fits this link?',
          options: ['PAN', 'LAN', 'MAN', 'Body Area Network'],
          correctIndex: 2,
          explanation: 'An 18 km interconnection spanning across a single city using Metro Ethernet is a textbook Metropolitan Area Network (MAN).',
        },
      },
    ],
    labTitle: 'NexaTech Scope & Scenario Architect',
    labSummary:
      'Inspect real-world NexaTech deployments, classify each into PAN, LAN, MAN, or WAN, and verify the coverage constraints and underlying technologies.',
    assessment: [
      {
        id: 'm02-a1',
        scenario: 'A field engineer pairs a tablet to a portable thermal label printer and wireless earbuds via Bluetooth at a desk (distance under 3 meters).',
        question: 'Which network scope describes these connected personal devices?',
        options: ['LAN', 'PAN', 'MAN', 'WAN'],
        correctIndex: 1,
        hint: 'Consider the 1–10 meter personal radius and low-power Bluetooth technology.',
        explanation: 'A Personal Area Network (PAN) interconnects personal peripherals around a single individual within ~10 meters.',
        wrongOptionExplanations: [
          'A LAN spans an office, room, or building using Ethernet/Wi-Fi infrastructure.',
          '',
          'A MAN spans a metropolitan area (kilometers).',
          'A WAN spans cities or countries over carrier lines.',
        ],
      },
      {
        id: 'm02-a2',
        scenario: 'NexaTech’s London office (5,570 km from HQ) must access the internal HR database hosted in New York.',
        question: 'Why cannot NexaTech simply run a standard Cat6 Ethernet cable between London and New York, and what scope is required?',
        options: [
          'Cat6 only carries voice; a PAN is required',
          'Cat6 copper has a 100 m distance limit; a carrier-leased WAN is required',
          'Cat6 works over oceans, but London uses a MAN',
          'LAN switches automatically bridge continents without WAN links',
        ],
        correctIndex: 1,
        hint: 'Recall the physical distance ceiling of twisted-pair copper Ethernet and who owns long-haul links.',
        explanation: 'Twisted-pair Ethernet degrades beyond 100 meters due to attenuation. Connecting offices across continents requires a Wide Area Network (WAN) over telecom carrier fiber/MPLS/VPN.',
        wrongOptionExplanations: [
          'Cat6 carries full digital Ethernet data, and PAN is limited to ~10 meters.',
          '',
          'Copper Cat6 fails well before 1 km, let alone 5,570 km.',
          'LAN switches cannot span 5,570 km without carrier WAN transport.',
        ],
      },
      {
        id: 'm02-a3',
        scenario: 'Which comparison of ownership and latency between a corporate LAN and a cross-country WAN is technically accurate?',
        question: 'Select the accurate engineering comparison:',
        options: [
          'LANs are leased from ISPs and have higher latency than WANs',
          'LANs are privately owned with sub-millisecond latency; WANs rely on telecom carriers and incur higher propagation latency',
          'Both PANs and WANs require submarine cables',
          'MANs have smaller coverage than PANs',
        ],
        correctIndex: 1,
        hint: 'Think about who owns the switches in your office versus the fiber buried between two cities.',
        explanation: 'An organization owns and manages its LAN switches directly for ultra-low latency, whereas WAN links cross third-party carrier networks over long distances.',
        wrongOptionExplanations: [
          'LANs are privately owned by the organization and achieve much lower latency than WANs.',
          '',
          'Only global WANs traverse submarine cables.',
          'PAN (<10 m) is much smaller than MAN (5–50 km).',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'M03',
    title: 'Design the Network',
    topic: 'Network Topologies',
    summary: 'Architect physical and logical topologies in an interactive canvas and test resilience against link and node failures.',
    difficulty: 'Beginner',
    xpReward: { lesson: 70, lab: 100, assessment: 110 },
    briefing: {
      companyContext:
        'NexaTech leased the entire 5th floor for 24 new developers and a core server closet. Currently, everything is daisy-chained on a makeshift line.',
      currentProblem:
        'Yesterday, one tripped power strip knocked an intermediate node offline—and half the engineering floor lost access to the build server.',
      incident:
        'Sarah Chen wants you to redesign the physical layout before contractors pull permanent cabling through the ceiling.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'sarah',
      managerInstructions:
        'Test Bus, Star, Ring, Mesh, Tree, and Hybrid topologies in the simulator. Trigger simulated node and cable failures so you see firsthand which designs survive a single-point failure.',
      objectives: [
        'Differentiate physical topology from logical topology.',
        'Evaluate Bus, Star, Ring, Mesh, Tree, and Hybrid designs.',
        'Build a star/redundant topology and verify fault tolerance during simulated failures.',
      ],
      expectedOutcome:
        'A documented fault-tolerant Star/Hybrid floor plan eliminating daisy-chain single points of failure.',
      skillsRequired: ['Physical vs Logical Topology', 'Fault Tolerance', 'Redundancy Math'],
      estimatedTime: '20 min',
    },
    lessons: [
      {
        id: 'm03-l1',
        title: 'Physical vs. Logical Topology & Core Patterns',
        definition:
          'Physical topology describes the actual geometric layout of cables and hardware nodes, whereas logical topology describes the path data signals take as they travel across the network.',
        simpleExplanation:
          'Physical topology is what you see when looking at the cables on the floor; logical topology is how the traffic actually flows from device to device.',
        technicalExplanation:
          'Classic topologies each balance cable cost, scalability, and fault tolerance differently. Bus shares a single coaxial backbone (a break halts the segment). Ring connects each node to two neighbors in a closed loop. Star connects every endpoint independently to a central switch (isolating cable faults to one host, though the center switch is critical unless dual-homed). Full Mesh links every node to every other node for maximum redundancy at high cabling cost. Tree (hierarchical star) stacks access switches beneath a distribution/core tier, and Hybrid blends multiple patterns (e.g., Star-Bus or redundant Star-Mesh core).',
        analogy:
          'A physical Star is like spokes on a bicycle wheel meeting at the hub. Even if all spokes physically meet at a switch, Ethernet logic might send broadcast frames to every spoke—that behavior is the logical topology.',
        terminology: [
          { term: 'Single Point of Failure', definition: 'One link or device whose failure disconnects downstream nodes.' },
          { term: 'Full Mesh', definition: 'Topology where every node has a direct link to every other node: n(n − 1) / 2 links.' },
          { term: 'Partial Mesh', definition: 'Redundant links placed selectively on critical core nodes to balance cost and resilience.' },
        ],
        diagramId: 'm03-topologies',
        diagramCaption: 'Structural comparison of Bus, Star, Ring, Mesh, and Hierarchical Tree topologies.',
        examples: [
          'Modern office floors use Physical Star topology wired back to a central switch closet.',
          'Core data center routers use Partial or Full Mesh uplinks so a single cut fiber never isolates a building.',
        ],
        formulas: [
          'Full Mesh Link Count = n(n − 1) / 2  (for n nodes)',
        ],
        workedExamples: [
          {
            title: 'Calculating Full Mesh Cabling Cost',
            steps: [
              'Suppose 6 core NexaTech switches require a Full Mesh.',
              'Substitute n = 6 into n(n − 1) / 2: 6 × (6 − 1) / 2 = 30 / 2.',
              'Result = 15 dedicated point-to-point cables. For 20 workstations, that would explode to 190 cables—showing why Full Mesh is reserved for core links, not endpoints.',
            ],
            result: '15 links for 6 nodes; 190 links for 20 nodes',
          },
        ],
        advantages: [
          'Star: Easy troubleshooting; cutting one host cable only affects that single host.',
          'Mesh: Eliminates single points of failure with alternate routing paths.',
        ],
        limitations: [
          'Bus: Single backbone break downs the whole segment; collisions degrade performance.',
          'Full Mesh: Quadratic O(n^2) cabling growth makes it impractical for end-user desks.',
        ],
        commonMistakes: [
          'Assuming physical Star topology guarantees zero single points of failure—if the central switch fails without redundancy, all connected endpoints lose connectivity.',
        ],
        importantFacts: [
          'Enterprise campuses almost universally use a Hybrid Hierarchical (Tree/Star) edge combined with a Mesh or redundant-ring core.',
        ],
        knowledgeCheck: {
          id: 'm03-kc1',
          question: 'How many direct point-to-point links are required to connect 5 core routers in a Full Mesh topology?',
          options: ['5 links', '8 links', '10 links', '20 links'],
          correctIndex: 2,
          explanation: 'Using n(n − 1)/2: 5 × 4 / 2 = 10 dedicated links.',
        },
      },
    ],
    labTitle: 'Interactive Topology Builder & Failure Simulator',
    labSummary:
      'Add PCs and switches, wire or remove links, load Bus/Star/Ring/Mesh presets, and inject simulated node or link failures to observe network survival.',
    assessment: [
      {
        id: 'm03-a1',
        scenario: 'In a traditional 10BASE2 Bus topology connecting 12 desks along one shared coaxial trunk, a facility contractor accidentally cuts the main cable between Desk 4 and Desk 5.',
        question: 'What happens to communication on that Bus segment?',
        options: [
          'Only Desk 4 loses connectivity',
          'Signal reflection and loss of termination break communication across the segment',
          'Traffic automatically reroutes backward through a redundant ring',
          'Switch ports isolate Desk 4 cleanly while Desks 1–3 and 5–12 keep working',
        ],
        correctIndex: 1,
        hint: 'A Bus relies on an unbroken terminated backbone shared by all stations.',
        explanation: 'A break in a Bus backbone destroys proper electrical termination at both ends, causing signal reflections that disrupt the entire shared segment.',
        wrongOptionExplanations: [
          'Individual host isolation happens in Star topology, not shared Bus topology.',
          '',
          'A Bus has no closed backup loop like a dual-ring or mesh.',
          'There is no central switch in a pure Bus topology.',
        ],
      },
      {
        id: 'm03-a2',
        scenario: 'You are designing NexaTech’s 5th-floor office for 24 employee desks plus 2 redundant core switches.',
        question: 'Which topology combines easy per-desk cabling with resilient core failover?',
        options: [
          'Full Mesh across all 24 employee desks',
          'Hybrid Star/Tree access switches dual-homed to redundant core switches',
          'Single shared Bus trunk',
          'Unidirectional single Ring through every desk laptop',
        ],
        correctIndex: 1,
        hint: 'Avoid O(n^2) cabling at desks while keeping redundancy at the core.',
        explanation: 'Wiring desks in a Star to access switches, and connecting access switches redundantly to two core switches (Hybrid Tree/Mesh), gives clean cable management and fault tolerance.',
        wrongOptionExplanations: [
          'Full Mesh for 26 nodes would require 325 cables—prohibitively expensive and messy.',
          '',
          'A Bus has poor bandwidth sharing and single-cable failure risk.',
          'Daisy-chaining employee laptops in a ring fails whenever one person unplugs their laptop.',
        ],
      },
      {
        id: 'm03-a3',
        scenario: 'A junior technician says: "Because all cables plug into one central rack switch, both the physical and logical topology must always be identical."',
        question: 'Why is this statement imprecise?',
        options: [
          'Physical layout describes cabling geometry, whereas logical topology describes actual data/signal flow (such as shared broadcast domains or virtual rings)',
          'Logical topology only applies to wireless networks',
          'Physical topology is configured in software using IP addresses',
          'Cables never affect physical topology',
        ],
        correctIndex: 0,
        hint: 'Think of legacy hubs or Token Ring MAUs wired physically as stars.',
        explanation: 'Physical Star wiring can behave logically as a shared Bus (when using a repeater hub) or a Ring (Token Ring MAU), proving physical and logical topologies are distinct concepts.',
        wrongOptionExplanations: [
          '',
          'Every wired and wireless network has both a physical and logical topology.',
          'Physical topology is the tangible cable/hardware placement, not IP software config.',
          'Physical topology is defined precisely by how cables and hardware link together.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'M04',
    title: 'The Hardware Room',
    topic: 'Hub, Switch, Router, Modem and Access Point',
    summary: 'Select and wire the right networking hardware inside NexaTech’s equipment room and eliminate broadcast bottlenecks.',
    difficulty: 'Beginner',
    xpReward: { lesson: 70, lab: 100, assessment: 110 },
    briefing: {
      companyContext:
        'NexaTech’s equipment closet currently holds a chaotic mix of legacy boxes left by the previous tenant: an old repeater hub, an unmanaged switch, a broadband modem, a router, and a wireless access point.',
      currentProblem:
        'Whenever Maya Patel’s support team transfers large OS images, every workstation on the floor slows to a crawl—and laptops on the east wing have zero Wi-Fi signal.',
      incident:
        'Daniel Reed traced the slowdown to an old 10/100 Hub plugged where the main Switch belongs, plus a missing gateway connection to the ISP modem.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'daniel',
      managerInstructions:
        'Audit the hardware room. Place the Modem, Router, Switch, and Wireless Access Point in their proper architectural roles, and prove why the legacy Hub caused collision-domain bottlenecks.',
      objectives: [
        'Compare the working principles of Hub, Switch, Router, Modem, and Wireless Access Point.',
        'Associate each device with its primary OSI layer (noting multi-layer capabilities accurately).',
        'Assemble and validate a working NexaTech office hardware topology.',
      ],
      expectedOutcome:
        'Cleanly segmented unicast switching internally, proper WAN routing via modem, and reliable wireless access.',
      skillsRequired: ['Network Hardware', 'Switching vs Routing', 'Collision & Broadcast Domains'],
      estimatedTime: '20 min',
    },
    lessons: [
      {
        id: 'm04-l1',
        title: 'Core Network Devices & OSI Layer Roles',
        definition:
          'Dedicated network hardware operates at specific layers of the protocol stack to regenerate signals, forward frames locally, bridge wireless clients, modulate carrier lines, or route packets between distinct networks.',
        simpleExplanation:
          'A Hub shouts every message to everyone; a Switch privately delivers frames to the exact destination port; an Access Point adds Wi-Fi to a wired LAN; a Modem converts ISP carrier signals; and a Router connects separate networks together.',
        technicalExplanation:
          '1. Hub (OSI Layer 1 — Physical): A multiport repeater that regenerates incoming electrical bits out every other port, creating one shared collision domain and half-duplex contention.\n2. Switch (typically OSI Layer 2 — Data Link; Layer 3 managed switches also exist): Inspects Ethernet MAC addresses, learns Source MAC → Port mappings into a CAM table, and forwards unicast frames solely to the destination port, isolating each port into its own collision domain.\n3. Wireless Access Point / AP (OSI Layers 1–2): Bridges IEEE 802.11 wireless frames onto a wired IEEE 802.3 Ethernet LAN.\n4. Modem (Modulator-Demodulator, OSI Layer 1–2 boundary): Translates digital Ethernet/serial frames into analog/optical/RF modulation required by ISP lines (DOCSIS coax, DSL, GPON ONT).\n5. Router (OSI Layer 3 — Network): Inspects destination IP addresses, consults a routing table, decrements TTL, and forwards packets across distinct IP networks while blocking Layer 2 broadcasts.',
        analogy:
          'A Hub is a megaphone in a crowded room; a Switch is an office mailroom delivering directly to each desk; a Router is the postal sorting center routing letters between different cities.',
        terminology: [
          { term: 'Collision Domain', definition: 'A network segment where simultaneous transmissions collide; hubs share one across all ports, switches give each port its own.' },
          { term: 'Broadcast Domain', definition: 'The set of devices receiving Layer 2 broadcast frames (FF:FF:FF:FF:FF:FF); switches forward broadcasts, routers stop them.' },
          { term: 'ONT / Modem', definition: 'Carrier-facing device converting ISP line modulation (coax/DSL/fiber) into local Ethernet handoff.' },
        ],
        diagramId: 'm04-devices',
        diagramCaption: 'Hardware chain from ISP line → Modem → Router → Switch → Wired PCs & Access Point.',
        examples: [
          'Replacing a 16-port Hub with a Gigabit Switch immediately eliminates collisions and lets pairs of hosts communicate at full duplex.',
          'Connecting a standalone Router WAN port to the ISP Modem gives NexaTech private LAN traffic a gateway to the Internet.',
        ],
        advantages: [
          'Switches isolate collision domains and learn MAC addresses automatically with zero manual host tables.',
          'Routers isolate broadcast storms and enforce firewall/NAT boundaries between networks.',
        ],
        limitations: [
          'Hubs force half-duplex operation and waste bandwidth on all ports; they are obsolete in modern production LANs.',
          'All-in-one "home routers" combine Router + Switch + AP in one plastic box, which students often mistake for a single device function.',
        ],
        commonMistakes: [
          'Confusing a Switch with a Router: switches forward within ONE network using MAC addresses; routers forward BETWEEN different networks using IP addresses.',
          'Confusing a Modem with a Router: a pure modem converts physical ISP signals and does not perform multi-subnet IP routing or NAT.',
        ],
        importantFacts: [
          'A Layer 2 switch breaks up collision domains (one per port) but maintains ONE shared broadcast domain (unless segmented with VLANs).',
          'A Router breaks up BOTH collision domains and broadcast domains.',
        ],
        knowledgeCheck: {
          id: 'm04-kc1',
          question: 'Which device inspects Layer 3 IP addresses to forward traffic between NexaTech’s internal office network and the external ISP network, while blocking local Layer 2 broadcasts?',
          options: ['Repeater Hub', 'Layer 2 Switch', 'Router', 'Passive Patch Panel'],
          correctIndex: 2,
          explanation: 'Routers operate at Layer 3 using IP addresses and routing tables, and they do not forward Layer 2 broadcast frames across interfaces.',
        },
      },
    ],
    labTitle: 'NexaTech Hardware Rack & Office Assembler',
    labSummary:
      'Place the Modem, Router, Switch, and Wireless Access Point into NexaTech’s office slots, wire the chain, run simulated traffic, and see why a Hub fails the speed audit.',
    assessment: [
      {
        id: 'm04-a1',
        scenario: 'When Workstation A sends a large file to the Build Server, Maya notices Workstation C and Workstation D—neither involved in the transfer—are experiencing heavy frame collisions and packet drops.',
        question: 'Which device is most likely sitting in the wiring closet connecting those four machines?',
        options: [
          'A managed Layer 2 Switch',
          'A Layer 1 Hub',
          'A Layer 3 Router',
          'An optical Modem',
        ],
        correctIndex: 1,
        hint: 'Which legacy box copies every incoming signal out to all ports and shares a single collision domain?',
        explanation: 'A Hub repeats electrical signals out every port, forcing all attached devices into one shared half-duplex collision domain.',
        wrongOptionExplanations: [
          'A Switch learns MAC addresses and isolates each port into its own collision domain.',
          '',
          'A Router separates networks at Layer 3 and isolates collision domains per interface.',
          'A Modem interfaces with an ISP carrier circuit rather than aggregating 4 office workstations.',
        ],
      },
      {
        id: 'm04-a2',
        scenario: 'NexaTech’s coax ISP line arrives at the server room wall, and 18 wired desktops plus 12 laptops need Internet access on a single corporate LAN.',
        question: 'In what exact order should traffic travel from the wall jack to the wired desktops?',
        options: [
          'Wall Jack → Switch → Modem → Router → Desktops',
          'Wall Jack → Modem → Router → Switch → Desktops (with Access Point off Switch)',
          'Wall Jack → Access Point → Hub → Modem → Desktops',
          'Wall Jack → Router → Modem → Hub → Desktops',
        ],
        correctIndex: 1,
        hint: 'First demodulate the ISP signal, then route/NAT at the boundary, then distribute to local wired and wireless ports.',
        explanation: 'The Modem demodulates the ISP signal into Ethernet, the Router separates the WAN from the internal LAN (performing routing/NAT), and the Switch fans connectivity out to wired desktops and the Access Point.',
        wrongOptionExplanations: [
          'A Switch cannot demodulate an ISP coax signal before the Modem.',
          '',
          'An Access Point bridges Wi-Fi to Ethernet; it cannot terminate an ISP coax signal directly.',
          'A Router requires the Modem upstream to convert the coax carrier signal to Ethernet.',
        ],
      },
      {
        id: 'm04-a3',
        scenario: 'A student argues: "A Layer 2 Switch isolates broadcast domains completely so ARP broadcasts never reach other desks."',
        question: 'How would Senior Engineer Sarah Chen correct this misconception?',
        options: [
          'Switches isolate collision domains per port, but forward Layer 2 broadcasts out all active ports in the same LAN/VLAN',
          'Switches convert every broadcast into a Layer 3 ICMP packet',
          'Switches drop all MAC addresses automatically',
          'Only Hubs forward broadcasts; Switches never forward them',
        ],
        correctIndex: 0,
        hint: 'Distinguish collision domains from broadcast domains on a Layer 2 Switch.',
        explanation: 'By default, a Layer 2 switch places each port in its own collision domain, yet all ports belong to a single broadcast domain (unless separated by VLANs and routed by a Layer 3 router).',
        wrongOptionExplanations: [
          '',
          'Switches operate at Layer 2 and do not rewrite frames into Layer 3 ICMP packets.',
          'Switches learn and retain MAC addresses in their CAM table.',
          'Both Hubs and Switches flood Layer 2 broadcasts (FF:FF:FF:FF:FF:FF); only Routers stop broadcasts by default.',
        ],
      },
    ],
  },
];
