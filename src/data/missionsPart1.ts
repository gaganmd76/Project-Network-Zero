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
    taskScenario: {
      title: 'Suite 401 First Workstation Link',
      description:
        'NexaTech just set up Suite 401 with 6 new desks and a central Build Server. Right now, engineers walk across the room with USB drives to copy a 10 MB project folder. Today, Maya plugged Desk-A and Desk-B together with a tested 100 Mbps Cat6 Ethernet cable. The green link lights turned on, showing the physical cable works, but the file-sharing tool failed with "Protocol Mismatch". Meanwhile, Sarah is deciding how all 25 staff will share files securely next month instead of keeping copies scattered across individual laptops.',
    },
    assessment: [
      {
        id: 'm01-a1',
        scenario: 'Desk-A and Desk-B show solid green cable link lights, yet the messaging tool reports "Protocol Mismatch".',
        question: 'Which of the five communication elements is missing or mismatched between Desk-A and Desk-B?',
        options: [
          'The transmission medium (Cat6 cable)',
          'A shared communication protocol',
          'The sender computer hardware',
          'An external Internet connection',
        ],
        correctIndex: 1,
        hint: 'Green link lights confirm the cable works; the computers just do not agree on the language rules.',
        explanation: 'A working cable provides the medium, while a shared protocol defines the rules for formatting and understanding messages.',
        wrongOptionExplanations: [
          'Solid green link lights confirm the Cat6 cable medium is working.',
          '',
          'Both computers are powered on and sending signals.',
          'Two local desks do not need Internet access to talk to each other.',
        ],
      },
      {
        id: 'm01-a2',
        scenario: 'In the scenario, Maya connected Desk-A directly to Desk-B over a 100 Mbps Cat6 cable to transfer a 10 MB file.',
        question: 'Which item in this setup acts as the "Transmission Medium"?',
        options: [
          'The 10 MB project folder',
          'The Cat6 Ethernet cable',
          'Desk-A',
          'The file-sharing application',
        ],
        correctIndex: 1,
        hint: 'The transmission medium is the physical pathway carrying the signals.',
        explanation: 'The Cat6 Ethernet cable is the physical medium carrying electrical signals between Desk-A (sender) and Desk-B (receiver).',
        wrongOptionExplanations: [
          'The 10 MB folder is the message (data), not the pathway.',
          '',
          'Desk-A is the sender device.',
          'The application uses protocols, not physical copper wiring.',
        ],
      },
      {
        id: 'm01-a3',
        scenario: 'During the 100 Mbps test link check, engineers measured an actual average transfer rate of 78 Mbps while copying files.',
        question: 'In networking terms, what are 100 Mbps and 78 Mbps called?',
        options: [
          '100 Mbps is Throughput; 78 Mbps is Bandwidth',
          '100 Mbps is Bandwidth; 78 Mbps is Throughput',
          'Both numbers measure Latency',
          'Both numbers measure Jitter',
        ],
        correctIndex: 1,
        hint: 'Bandwidth is the top rated speed; throughput is the real speed achieved.',
        explanation: 'Bandwidth is the theoretical maximum link speed (100 Mbps), while throughput is the actual delivered data rate (78 Mbps).',
        wrongOptionExplanations: [
          'Those two terms are swapped—100 Mbps is rated bandwidth and 78 Mbps is real throughput.',
          '',
          'Latency measures travel delay in milliseconds, not Mbps.',
          'Jitter measures variation in delay, not transfer speed.',
        ],
      },
      {
        id: 'm01-a4',
        scenario: 'Sarah wants all 25 staff in Suite 401 to log in with one account, store shared files in one place, and run automatic nightly backups.',
        question: 'Which network architecture should NexaTech choose for the 25-person office?',
        options: [
          'Client-Server architecture with a dedicated Build/File Server',
          'Peer-to-Peer file sharing with files stored on random laptops',
          'Passing USB flash drives between desks',
          'A single disconnected workstation',
        ],
        correctIndex: 0,
        hint: 'Which model puts shared files and user logins in one central machine?',
        explanation: 'Client-Server architecture centralizes files, permissions, and backups on dedicated servers so 25 staff stay in sync.',
        wrongOptionExplanations: [
          '',
          'Peer-to-Peer scatters files across laptops and makes backups and permissions hard to manage at 25-user scale.',
          'USB flash drives cause version conflicts and do not scale.',
          'A disconnected workstation cannot serve 25 users.',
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
    taskScenario: {
      title: 'NexaTech Four-Scale Expansion Plan',
      description:
        'NexaTech now operates across four distances: (1) At her desk, Maya pairs her laptop to Bluetooth earbuds and a wireless mouse within 2 meters; (2) Inside Suite 401, 45 workstations and 2 printers connect over Gigabit Ethernet switches and office Wi-Fi; (3) Across the city, a leased 14 km fiber ring links Headquarters to NexaTech’s downtown backup vault; (4) Internationally, a carrier-leased MPLS/VPN circuit connects New York HQ to the London office 5,570 km away. Procurement wants to know which classification fits each deployment before buying cables.',
    },
    assessment: [
      {
        id: 'm02-a1',
        scenario: 'Maya pairs her Bluetooth earbuds and wireless mouse to her desk laptop within a 2-meter radius.',
        question: 'Which network type describes this personal desk setup?',
        options: ['PAN', 'LAN', 'MAN', 'WAN'],
        correctIndex: 0,
        hint: 'Think of short-range (~1–10 m) wireless connections around one person.',
        explanation: 'A Personal Area Network (PAN) connects personal peripherals within roughly 1–10 meters around one user.',
        wrongOptionExplanations: [
          '',
          'A LAN covers a room, office floor, or building.',
          'A MAN spans across a city.',
          'A WAN spans across regions or countries.',
        ],
      },
      {
        id: 'm02-a2',
        scenario: 'Inside Suite 401, 45 workstations and 2 office printers connect through privately owned Ethernet switches and office Wi-Fi.',
        question: 'How is this single-office network classified?',
        options: ['PAN', 'LAN', 'MAN', 'WAN'],
        correctIndex: 1,
        hint: 'It is privately owned and stays inside one office suite.',
        explanation: 'A Local Area Network (LAN) is a privately managed network inside a single room, office floor, or building.',
        wrongOptionExplanations: [
          'PAN is only for one person’s ~10 m peripherals.',
          '',
          'MAN spans kilometers across a city.',
          'WAN connects distant cities or countries.',
        ],
      },
      {
        id: 'm02-a3',
        scenario: 'A 14 km Metro Ethernet fiber ring links NexaTech’s HQ to its backup vault across the same city.',
        question: 'Which classification fits this city-wide link?',
        options: ['PAN', 'LAN', 'MAN', 'Point-to-Point USB'],
        correctIndex: 2,
        hint: 'Links spanning 5–50 km within one metropolitan city have their own name.',
        explanation: 'A Metropolitan Area Network (MAN) interconnects buildings or campuses within the same city (~5–50 km).',
        wrongOptionExplanations: [
          'PAN only covers a few meters around one desk.',
          'LANs are local to one building or immediate site, not 14 km across a city.',
          '',
          'USB cables only reach a few meters.',
        ],
      },
      {
        id: 'm02-a4',
        scenario: 'Procurement asked if they can just pull a single standard Cat6 Ethernet cable between the New York HQ and London office (5,570 km).',
        question: 'Why is that impossible, and what network classification is required instead?',
        options: [
          'Cat6 copper is limited to 100 meters; a carrier-leased WAN is required',
          'Cat6 works up to 10,000 km; only a LAN switch is needed',
          'London can connect directly over a Bluetooth PAN',
          'Cat6 cables only work for printers, not servers',
        ],
        correctIndex: 0,
        hint: 'Remember the standard maximum length for twisted-pair Cat6 Ethernet.',
        explanation: 'Standard Cat6 Ethernet is limited to 100 meters per run. Long-distance connections across countries require a Wide Area Network (WAN) leased from telecom carriers.',
        wrongOptionExplanations: [
          '',
          'Copper Ethernet signal degrades beyond 100 meters.',
          'Bluetooth PAN only works within ~10 meters.',
          'Cat6 carries all data types, just not beyond 100 meters.',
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
    taskScenario: {
      title: '5th-Floor Cabling & Core Redundancy Redesign',
      description:
        'On NexaTech’s 5th floor, 24 developer desks are currently wired along an old single-cable Bus trunk. Yesterday, a contractor cut the trunk between Desk 4 and Desk 5, and the entire floor lost connectivity. Sarah wants to rewire all 24 desks directly to access switches in the closet (so one bad desk cable never disconnects others), and connect 4 core switches together in a Full Mesh so no single cut fiber can take down the core.',
    },
    assessment: [
      {
        id: 'm03-a1',
        scenario: 'In the old layout, a contractor cut the shared Bus backbone cable between Desk 4 and Desk 5.',
        question: 'Why did the entire Bus segment fail instead of just Desk 4?',
        options: [
          'A Bus shares one main backbone cable, so a break disrupts termination and communication across the whole segment',
          'Bus topologies automatically turn off all PCs when one desk unplugs',
          'Desk 5 holds the only IP address on the floor',
          'A central switch shut down all 24 ports',
        ],
        correctIndex: 0,
        hint: 'In a Bus topology, every station shares the exact same backbone wire.',
        explanation: 'Because all stations share one terminated backbone in a Bus, breaking the cable anywhere disrupts the entire segment.',
        wrongOptionExplanations: [
          '',
          'PCs stay powered on, but signals reflect and fail across the broken wire.',
          'Each desk has its own address; the shared medium failed.',
          'A pure Bus topology has no central switch.',
        ],
      },
      {
        id: 'm03-a2',
        scenario: 'Sarah plans to wire each of the 24 desks with its own dedicated cable straight into a central floor switch.',
        question: 'Which topology is she using for the 24 desks, and what happens if Desk 7’s cable is cut?',
        options: [
          'Ring topology; all 24 desks disconnect',
          'Star topology; only Desk 7 loses connectivity while the other 23 keep working',
          'Full Mesh; 276 cables are needed',
          'Bus topology; half the floor goes offline',
        ],
        correctIndex: 1,
        hint: 'Every desk has its own independent spoke to the central switch.',
        explanation: 'In a Star topology, each device has an independent link to the central switch, so a single cable fault only isolates that one desk.',
        wrongOptionExplanations: [
          'Wiring each desk independently to a central switch is Star, not Ring.',
          '',
          'Full Mesh connects every desk directly to every other desk.',
          'A Star isolates desk cable faults cleanly.',
        ],
      },
      {
        id: 'm03-a3',
        scenario: 'In the server room, Sarah wants 4 core switches wired in a Full Mesh so every core switch has a direct link to every other core switch.',
        question: 'Using the formula n(n − 1) / 2, how many cables are needed for n = 4 core switches?',
        options: ['4 cables', '6 cables', '8 cables', '12 cables'],
        correctIndex: 1,
        hint: 'Plug n = 4 into 4 × (4 − 1) / 2.',
        explanation: '4 × 3 / 2 = 6 dedicated cables connect all 4 switches in a Full Mesh.',
        wrongOptionExplanations: [
          '4 cables would form a Ring, leaving diagonal pairs unconnected.',
          '',
          '8 cables is more than needed for 4 nodes.',
          '12 counts every link twice (A→B and B→A).',
        ],
      },
      {
        id: 'm03-a4',
        scenario: 'Why is Sarah NOT putting all 24 employee desks in a Full Mesh?',
        question: 'What is the main drawback of Full Mesh at large device counts?',
        options: [
          'Full Mesh has zero fault tolerance',
          'The cable count grows rapidly (276 cables for 24 desks), making cost and cabling impractical',
          'Full Mesh prevents two desks from talking directly',
          'Switches cannot use Ethernet cables in a Mesh',
        ],
        correctIndex: 1,
        hint: 'Calculate 24 × 23 / 2 to see why desks use Star instead.',
        explanation: 'Full Mesh requires n(n − 1)/2 links, which scales quadratically—276 cables for 24 desks—so it is reserved for small core groups while desks use Star.',
        wrongOptionExplanations: [
          'Full Mesh actually provides the highest fault tolerance.',
          '',
          'Full Mesh connects every pair directly.',
          'Core switches regularly form meshes over Ethernet or fiber.',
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
    taskScenario: {
      title: 'Equipment Room Slowdown & Wi-Fi Upgrade',
      description:
        'In NexaTech’s equipment room, an ISP coax line enters the wall jack. Currently, 10 wired desktops and the Build Server are plugged into an old 10/100 Hub, and the east-wing laptops have no Wi-Fi signal. Whenever PC-1 copies a large OS image to the Build Server, every other PC on the floor slows down with heavy collisions. Daniel wants to replace the Hub with a managed Switch, wire the Modem → Router → Switch chain cleanly, and plug a Wireless Access Point into the Switch for east-wing laptops.',
    },
    assessment: [
      {
        id: 'm04-a1',
        scenario: 'When PC-1 transfers a big file to the Build Server through the old Hub, unrelated PCs on other ports experience collisions and slow speeds.',
        question: 'Why did the Hub cause collisions across all connected PCs?',
        options: [
          'A Hub repeats incoming signals out every port, forcing all devices into one shared collision domain',
          'A Hub encrypts every packet twice',
          'A Hub operates at Layer 3 using IP routing tables',
          'A Hub blocks all MAC addresses from learning',
        ],
        correctIndex: 0,
        hint: 'Think of a Hub as a megaphone shouting every bit to every port.',
        explanation: 'A Layer 1 Hub has no MAC table and copies every electrical signal to every port, creating a single shared half-duplex collision domain.',
        wrongOptionExplanations: [
          '',
          'Hubs perform no encryption; they are simple physical repeaters.',
          'Routers operate at Layer 3; Hubs operate at Layer 1.',
          'Hubs do not inspect MAC addresses at all.',
        ],
      },
      {
        id: 'm04-a2',
        scenario: 'Daniel swaps the old Hub for a Gigabit Layer 2 Switch.',
        question: 'How does the Switch fix the collisions between PC-1 and the Build Server?',
        options: [
          'It learns MAC addresses per port and sends unicast frames directly to the destination port, giving each port its own collision domain',
          'It turns off half the office ports automatically',
          'It routes packets using public Internet IP addresses',
          'It modulates coax ISP signals into Wi-Fi',
        ],
        correctIndex: 0,
        hint: 'Switches inspect Layer 2 MAC addresses rather than shouting out every port.',
        explanation: 'A Switch maps each device’s MAC address to its switch port and forwards unicast frames solely to the destination port, isolating collision domains.',
        wrongOptionExplanations: [
          '',
          'All ports stay active and can communicate simultaneously at full duplex.',
          'Internal switching uses Layer 2 MAC addresses, not public IPs.',
          'Modulating coax is the Modem’s job, and Wi-Fi is the Access Point’s job.',
        ],
      },
      {
        id: 'm04-a3',
        scenario: 'You need to wire the ISP coax wall jack so all 10 wired desktops and the east-wing Wi-Fi laptops get Internet access.',
        question: 'Which hardware order correctly connects the ISP line to the local devices?',
        options: [
          'Wall Jack → Switch → Modem → Router → PCs',
          'Wall Jack → Modem → Router → Switch → PCs & Wireless Access Point',
          'Wall Jack → Wireless Access Point → Hub → Modem → PCs',
          'Wall Jack → Router → Modem → Switch → PCs',
        ],
        correctIndex: 1,
        hint: 'First translate the ISP signal, then route between WAN and LAN, then distribute to local ports.',
        explanation: 'The Modem converts the ISP coax signal to Ethernet, the Router separates WAN and LAN at Layer 3, and the Switch connects the wired PCs and Wireless Access Point.',
        wrongOptionExplanations: [
          'A Switch cannot decode raw ISP coax signals before the Modem.',
          '',
          'An Access Point cannot terminate an ISP coax line directly.',
          'The Modem must sit before the Router to translate the carrier signal.',
        ],
      },
      {
        id: 'm04-a4',
        scenario: 'East-wing laptops need to join the same office LAN wirelessly without running new Ethernet cables to every laptop.',
        question: 'Which device plugs into the Switch to provide Wi-Fi access to the wired LAN?',
        options: [
          'A Repeater Hub',
          'A Wireless Access Point (AP)',
          'A second ISP Coax Modem',
          'A Fiber Patch Panel',
        ],
        correctIndex: 1,
        hint: 'Which device bridges IEEE 802.11 Wi-Fi frames onto a wired Ethernet LAN?',
        explanation: 'A Wireless Access Point (AP) connects wireless Wi-Fi clients directly into the wired Ethernet switch network.',
        wrongOptionExplanations: [
          'A Hub is wired-only and obsolete.',
          '',
          'A Modem converts ISP carrier lines, not local Wi-Fi.',
          'A patch panel is passive cabling hardware with no Wi-Fi radio.',
        ],
      },
    ],
  },
];
