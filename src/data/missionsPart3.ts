import { MissionDefinition } from '../types/network';

export const MISSIONS_PART_3: MissionDefinition[] = [
  {
    id: 10,
    code: 'M10',
    title: 'Internal or External?',
    topic: 'Public and Private IP Addresses',
    summary: 'Separate internal RFC 1918 networks from Internet-routable public IPv4 infrastructure and trace NAT gateway translation.',
    difficulty: 'Intermediate',
    xpReward: { lesson: 85, lab: 120, assessment: 130 },
    briefing: {
      companyContext:
        'NexaTech’s ISP assigned a single public IPv4 address (203.0.113.14) to the headquarters gateway, yet over 60 internal laptops, servers, and printers must access the Internet.',
      currentProblem:
        'A contractor accidentally configured internal printers with public IP addresses borrowed from a random range, causing routing blackholes when staff visit external websites.',
      incident:
        'Alex Morgan asks you to audit every NexaTech interface, enforce RFC 1918 private addressing internally, and verify Network Address Translation (NAT) on the Internet gateway.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'alex',
      managerInstructions:
        'Clean up the internal-vs-external addressing boundary. Classify every sample address accurately under RFC 1918 and trace how our gateway translates private sessions onto the public Internet.',
      objectives: [
        'Memorize and apply all three RFC 1918 private IPv4 ranges.',
        'Contrast globally unique Public IPs with locally reusable Private IPs.',
        'Explain how NAT/PAT translates private internal sessions through a public gateway IP.',
      ],
      expectedOutcome:
        'All internal NexaTech devices use RFC 1918 addresses behind an accurately configured NAT boundary.',
      skillsRequired: ['RFC 1918 Ranges', 'Public vs Private IP', 'NAT Gateway Architecture'],
      estimatedTime: '20 min',
    },
    lessons: [
      {
        id: 'm10-l1',
        title: 'RFC 1918 Private Ranges, Public IPs & NAT',
        definition:
          'Public IPv4 addresses are globally unique addresses routable across the public Internet, whereas Private IPv4 addresses (defined in RFC 1918) are reserved for internal organizational use and dropped by Internet backbone routers.',
        simpleExplanation:
          'Inside NexaTech’s building, extension numbers like "Desk 104" work everywhere internally—just like Private IPs. When calling the outside world, every call goes out through the company’s single public phone number—just like a Public IP using NAT.',
        technicalExplanation:
          'To conserve scarce IPv4 addresses and isolate internal endpoints, RFC 1918 reserves three private IPv4 blocks:\n1. 10.0.0.0/8 (10.0.0.0 – 10.255.255.255): ~16.7 million addresses.\n2. 172.16.0.0/12 (172.16.0.0 – 172.31.255.255): ~1.04 million addresses.\n3. 192.168.0.0/16 (192.168.0.0 – 192.168.255.255): 65,536 addresses.\n\nNote that 172.15.x.x and 172.32.x.x are PUBLIC addresses—only 172.16 through 172.31 in the second octet are RFC 1918 private! Because ISP routers never advertise RFC 1918 prefixes globally, internal hosts use Network Address Translation (NAT / PAT) at the edge router to rewrite Private Source IPs (and track unique source ports) into the router’s Public WAN IP.',
        analogy:
          'A corporate mailroom: employees send letters internally using private cubby IDs (192.168.1.50), while outbound mail is stamped with the company’s public P.O. Box (203.0.113.14) and a tracking ID so replies return to the right desk.',
        terminology: [
          { term: 'RFC 1918', definition: 'IETF standard defining the three private IPv4 address allocations (10/8, 172.16/12, 192.168/16).' },
          { term: 'NAT / PAT (Port Address Translation)', definition: 'Router mechanism mapping many internal Private IP:Port tuples onto a single Public IP using unique translated ports.' },
          { term: 'APIPA (169.254.0.0/16)', definition: 'Link-local fallback IPv4 range self-assigned when DHCP fails; neither RFC 1918 nor Internet-routable.' },
        ],
        diagramId: 'm10-nat',
        diagramCaption: 'Internal RFC 1918 hosts translating through NexaTech NAT Gateway to public Internet servers.',
        examples: [
          '10.42.8.15 → Private (within 10.0.0.0/8)',
          '172.24.100.5 → Private (within 172.16.0.0/12)',
          '172.32.0.1 → Public! (outside 172.16–172.31)',
          '198.51.100.22 → Public (documentation/routable range outside RFC 1918)',
        ],
        advantages: [
          'Thousands of organizations can reuse 192.168.1.0/24 internally without colliding globally.',
          'NAT hides internal host topology from unsolicited inbound Internet traffic.',
        ],
        limitations: [
          'NAT breaks strict end-to-end IP reachability, complicating peer-to-peer protocols, inbound servers (requiring port forwarding), and IPsec traversal.',
        ],
        commonMistakes: [
          'Assuming ALL 172.x.x.x addresses are private—only 172.16.0.0 through 172.31.255.255 are private!',
          'Thinking NAT replaces firewall security completely rather than serving primarily as an address-conservation translation layer.',
        ],
        importantFacts: [
          'RIRs (ARIN, RIPE, APNIC, LACNIC, AFRINIC) allocate globally unique Public IPv4 blocks; anyone may configure RFC 1918 blocks internally without registration.',
        ],
        knowledgeCheck: {
          id: 'm10-kc1',
          question: 'Which of the following IPv4 addresses is a PUBLIC address rather than an RFC 1918 private address?',
          options: ['10.254.12.8', '172.31.255.10', '172.32.1.10', '192.168.99.4'],
          correctIndex: 2,
          explanation: 'The 172.16.0.0/12 private block ends at 172.31.255.255. Therefore 172.32.1.10 is a Public IPv4 address.',
        },
      },
    ],
    labTitle: 'Gateway NAT Simulator & RFC 1918 Classifier',
    labSummary:
      'Audit NexaTech’s gateway diagram, run simulated NAT/PAT translations from private hosts to public servers, and classify sample IPv4 addresses.',
    assessment: [
      {
        id: 'm10-a1',
        scenario: 'You inspect four branch routers and find these WAN/LAN interface IPs: (A) 172.15.8.1, (B) 172.16.8.1, (C) 10.0.12.1, (D) 192.168.50.1.',
        question: 'Which address falls OUTSIDE the RFC 1918 private ranges and belongs to the public IPv4 pool?',
        options: ['172.15.8.1', '172.16.8.1', '10.0.12.1', '192.168.50.1'],
        correctIndex: 0,
        hint: 'Check the lower boundary of the 172.16.0.0/12 private range.',
        explanation: '172.16.0.0/12 spans 172.16.0.0 through 172.31.255.255. 172.15.8.1 is just below 172.16 and is therefore a Public IP.',
        wrongOptionExplanations: [
          '',
          '172.16.8.1 is the start of the RFC 1918 172.16/12 block.',
          '10.0.12.1 belongs to RFC 1918 10.0.0.0/8.',
          '192.168.50.1 belongs to RFC 1918 192.168.0.0/16.',
        ],
      },
      {
        id: 'm10-a2',
        scenario: 'Two NexaTech workstations—192.168.1.10 and 192.168.1.11—simultaneously fetch HTTPS pages from external server 93.184.216.34 through a single public router IP 203.0.113.14.',
        question: 'How does the gateway router keep both reply streams separate when responses arrive back at 203.0.113.14?',
        options: [
          'It broadcasts every external reply to all 60 internal hosts',
          'PAT/NAPT records unique translated source port mappings in its NAT translation table for each internal IP:Port session',
          'It strips the destination IP header completely',
          'It temporarily assigns 203.0.113.14 to both workstations simultaneously',
        ],
        correctIndex: 1,
        hint: 'Think about how Port Address Translation (PAT) distinguishes connections sharing one public IP.',
        explanation: 'Port Address Translation (PAT) maps each internal IP:SourcePort pair to a distinct external SourcePort on 203.0.113.14, storing the tuple in a state table to route replies accurately.',
        wrongOptionExplanations: [
          'Broadcasting replies would leak traffic and break TCP state.',
          '',
          'IP headers are essential for Layer 3 delivery.',
          'Two hosts cannot hold the same IP simultaneously without conflicts.',
        ],
      },
      {
        id: 'm10-a3',
        scenario: 'Maya sees a laptop whose IPv4 address suddenly shows 169.254.44.18 / 255.255.0.0 with no default gateway.',
        question: 'What does 169.254.44.18 indicate about the laptop’s network status?',
        options: [
          'It successfully received an RFC 1918 enterprise lease',
          'It failed to reach a DHCP server and fell back to Link-Local APIPA addressing',
          'It is directly connected to the public Internet backbone',
          'It is running in IPv6 loopback mode',
        ],
        correctIndex: 1,
        hint: 'Check what 169.254.0.0/16 signifies in Windows/macOS/Linux clients.',
        explanation: '169.254.0.0/16 is APIPA (Link-Local). Hosts auto-assign an address here only when DHCP requests time out, meaning local cable/DHCP service needs inspection.',
        wrongOptionExplanations: [
          '169.254/16 is Link-Local (RFC 3927), not an RFC 1918 enterprise lease.',
          '',
          'Link-Local 169.254 addresses are non-routable across gateways.',
          'IPv6 loopback is ::1.',
        ],
      },
    ],
  },
  {
    id: 11,
    code: 'M11',
    title: 'Divide and Conquer',
    topic: 'Subnet Masks and CIDR',
    summary: 'Manipulate binary subnet masks and CIDR prefixes to calculate network boundaries, broadcast addresses, and usable host ranges.',
    difficulty: 'Intermediate',
    xpReward: { lesson: 90, lab: 130, assessment: 140 },
    briefing: {
      companyContext:
        'NexaTech is preparing to partition its flat office network into isolated blocks. Before dividing address space across departments, every engineer must fluently convert between dotted-decimal subnet masks and CIDR slash notation.',
      currentProblem:
        'Sarah Chen spotted a route entry configured as 172.16.45.130/26, and half the team could not determine its network address, broadcast address, or usable host bounds.',
      incident:
        'Sarah set up an interactive Bitwise Subnet Visualiser so you can verify exact binary boundaries before touching production routers.',
      yourRole: 'Junior Network Engineer',
      leadCharacter: 'sarah',
      managerInstructions:
        'Inspect how a 32-bit subnet mask partitions network bits (1s) from host bits (0s). Master Network Address, Broadcast Address, Usable Host Range, and CIDR prefix conversions.',
      objectives: [
        'Explain how contiguous 1s and 0s in a binary subnet mask separate network and host bits.',
        'Convert seamlessly between CIDR notation (/n) and dotted-decimal subnet masks.',
        'Calculate Network Address, Broadcast Address, First/Last Usable Host, and Total Usable Hosts.',
      ],
      expectedOutcome:
        'Accurate binary AND boundary calculations and 100% pass rate on the CIDR prefix drill.',
      skillsRequired: ['CIDR Notation', 'Bitwise AND', 'Network & Broadcast Bounds'],
      estimatedTime: '25 min',
    },
    lessons: [
      {
        id: 'm11-l1',
        title: 'Subnet Masks, Bitwise AND & CIDR Notation',
        definition:
          'A subnet mask is a 32-bit pattern of contiguous 1-bits followed by contiguous 0-bits that marks which portion of an IPv4 address identifies the network and which identifies the host. Classless Inter-Domain Routing (CIDR) writes the count of 1-bits compactly as /n.',
        simpleExplanation:
          'Instead of writing 255.255.255.0 every time, CIDR counts the leading 1-bits in binary and simply writes /24. Any bit under a 1 is locked to the Network ID; any bit under a 0 can vary for Hosts.',
        technicalExplanation:
          'Given an IP address and a CIDR prefix /n:\n• Network bits = n; Host bits h = 32 − n.\n• Network Address = IP AND Subnet Mask (all host bits set to 0).\n• Broadcast Address = Network Address OR Wildcard Mask (all host bits set to 1).\n• Total Addresses = 2^h.\n• Usable Host Addresses = 2^h − 2 (for /30 or wider, excluding the Network Address and Broadcast Address).\n• First Usable = Network Address + 1; Last Usable = Broadcast Address − 1.\n\nQuick Block Size ("Magic Number") Method: In the octet where the mask is neither 255 nor 0, Block Size = 256 − Mask Octet (equivalently 2^(bits remaining in that octet)). Multiples of that block size immediately locate every subnet boundary!',
        analogy:
          'Like a stencil laid over a 32-digit serial number: the cut-out holes (0s) show the local room numbers, while the covered digits (1s) stay fixed as the building ID.',
        terminology: [
          { term: 'CIDR (/n)', definition: 'Prefix length notation counting leading 1-bits in the 32-bit mask (e.g., /26 = 26 ones, 6 zeros).' },
          { term: 'Network Address', definition: 'Lowest address in a subnet (all host bits = 0); identifies the subnet itself, not assignable to hosts.' },
          { term: 'Broadcast Address', definition: 'Highest address in a subnet (all host bits = 1); delivers to all hosts on that subnet.' },
        ],
        diagramId: 'm11-cidr-bits',
        diagramCaption: '32-bit bitwise AND operation separating /26 Network prefix bits from 6 Host bits.',
        examples: [
          '/24 = 255.255.255.0 (8 host bits → 256 total, 254 usable)',
          '/26 = 255.255.255.192 (6 host bits → 64 total, 62 usable)',
          '/28 = 255.255.255.240 (4 host bits → 16 total, 14 usable)',
          '/30 = 255.255.255.252 (2 host bits → 4 total, 2 usable — ideal for router point-to-point links)',
        ],
        formulas: [
          'Host bits h = 32 − CIDR',
          'Usable Hosts = 2^h − 2  (for CIDR ≤ 30)',
          'Block Size in interesting octet = 256 − Mask_Octet',
        ],
        workedExamples: [
          {
            title: 'Analyzing 172.16.45.130 /26',
            steps: [
              '/26 means 26 network bits → 255.255.255.192 (192 = 128 + 64).',
              'Host bits h = 32 − 26 = 6 → Total addresses = 2^6 = 64; Usable = 64 − 2 = 62.',
              'Block size in 4th octet = 256 − 192 = 64. Subnets step by 64: .0, .64, .128, .192.',
              '130 falls inside the .128 block (.128 to .191).',
              'Network = 172.16.45.128, First = .129, Last = .190, Broadcast = .191.',
            ],
            result: 'Network 172.16.45.128 | Range .129–.190 | Broadcast .191',
          },
        ],
        advantages: [
          'CIDR eliminates wasteful Class A/B/C boundaries, enabling precise address blocks sized to real needs.',
        ],
        limitations: [
          'Non-contiguous masks (like 255.0.255.0) are invalid in modern IPv4 routing.',
        ],
        commonMistakes: [
          'Forgetting to subtract 2 when calculating usable hosts (2^h − 2), accidentally assigning the Network or Broadcast IP to a PC.',
          'Thinking /25 has 25 host bits—/25 means 25 NETWORK bits and 7 host bits (126 usable)!',
        ],
        importantFacts: [
          'Prefix /31 (RFC 3021) is a special exception supporting 2 hosts on point-to-point router links without broadcast.',
          'Prefix /32 represents a single specific host route (e.g., loopback or firewall rule).',
        ],
        knowledgeCheck: {
          id: 'm11-kc1',
          question: 'How many usable host IPv4 addresses are available in a /27 subnet (255.255.255.224)?',
          options: ['14', '30', '32', '62'],
          correctIndex: 1,
          explanation: 'Host bits h = 32 − 27 = 5. Total addresses = 2^5 = 32. Usable hosts = 32 − 2 = 30.',
        },
      },
    ],
    labTitle: 'Interactive Subnet Mask & Binary CIDR Visualiser',
    labSummary:
      'Manipulate IPv4 addresses and CIDR prefixes (/8–/30) to watch live 32-bit binary masks, bitwise AND results, and complete the CIDR conversion drills.',
    assessment: [
      {
        id: 'm11-a1',
        scenario: 'A NexaTech server interface is configured with IP 192.168.40.77 and subnet mask 255.255.255.224 (/27).',
        question: 'What are the exact Network Address and Broadcast Address of this server’s subnet?',
        options: [
          'Network 192.168.40.0, Broadcast 192.168.40.255',
          'Network 192.168.40.64, Broadcast 192.168.40.95',
          'Network 192.168.40.32, Broadcast 192.168.40.63',
          'Network 192.168.40.64, Broadcast 192.168.40.127',
        ],
        correctIndex: 1,
        hint: 'Block size for 255.255.255.224 is 256 − 224 = 32.',
        explanation: 'Subnets increment by 32 (.0, .32, .64, .96). 77 sits inside the .64 block, which ends right before .96 at .95.',
        wrongOptionExplanations: [
          '.0–.255 corresponds to a /24 mask, not /27.',
          '',
          '77 is larger than .63, so it is in the next block.',
          '.64–.127 would be a /26 (64 addresses), not a /27 (32 addresses).',
        ],
      },
      {
        id: 'm11-a2',
        scenario: 'You need a subnet mask for a small branch router point-to-point link that will connect ONLY 2 router interfaces.',
        question: 'Which CIDR prefix gives the smallest standard subnet providing at least 2 usable host addresses?',
        options: ['/28', '/29', '/30', '/32'],
        correctIndex: 2,
        hint: 'Solve 2^h − 2 ≥ 2.',
        explanation: 'With /30, h = 2 host bits → 2^2 − 2 = 2 usable host addresses, wasting zero extra usable space in standard subnetting.',
        wrongOptionExplanations: [
          '/28 gives 14 usable hosts—wasting 12 addresses on a 2-router link.',
          '/29 gives 6 usable hosts.',
          '',
          '/32 is a single host route (only 1 address total).',
        ],
      },
      {
        id: 'm11-a3',
        scenario: 'A router configuration displays mask 255.255.240.0.',
        question: 'What is the equivalent CIDR prefix length?',
        options: ['/16', '/18', '/20', '/22'],
        correctIndex: 2,
        hint: 'First two octets = 16 bits. How many leading 1s are in 240 (128+64+32+16)?',
        explanation: '255.255 = 16 bits. 240 in binary is 11110000 (4 bits). 16 + 4 = /20.',
        wrongOptionExplanations: [
          '/16 is 255.255.0.0.',
          '/18 is 255.255.192.0.',
          '',
          '/22 is 255.255.252.0.',
        ],
      },
    ],
  },
  {
    id: 12,
    code: 'M12',
    title: 'The Subnet Challenge',
    topic: 'Introduction to Subnetting',
    summary: 'Divide NexaTech’s IPv4 address block into non-overlapping subnets sized for Engineering, IT, HR, Finance, and Guest Wi-Fi.',
    difficulty: 'Advanced',
    xpReward: { lesson: 100, lab: 160, assessment: 150 },
    briefing: {
      companyContext:
        'NexaTech has grown to 5 distinct departments in Headquarters: Engineering, IT Department, Guest Network, Human Resources, and Finance. Putting everyone in one flat broadcast domain causes broadcast chatter and security exposure.',
      currentProblem:
        'Management allocated a single 192.168.10.0/24 (and 172.16.0.0/22 in expanded scenarios) block. If subnets overlap or are too small, departments will either drop hosts or suffer routing collisions.',
      incident:
        'Sarah Chen handed you the master IP allocation sheet: size each department’s subnet efficiently, calculate exact network/mask/host/broadcast bounds, and ensure zero overlap.',
      yourRole: 'Junior Network Engineer (Subnet Architect)',
      leadCharacter: 'sarah',
      managerInstructions:
        'Use Variable Length Subnet Masking (VLSM)—always allocate the LARGEST host requirement first so boundaries align cleanly without overlapping. Verify your plan programmatically in the Subnet Architect Lab.',
      objectives: [
        'Explain why subnetting improves security, reduces broadcast traffic, and conserves IP space.',
        'Compare Fixed-Length Subnet Masking (FLSM) with Variable-Length Subnet Masking (VLSM).',
        'Design and programmatically validate a 5-department zero-overlap subnet allocation.',
      ],
      expectedOutcome:
        'A fully validated, non-overlapping VLSM addressing plan for all 5 NexaTech departments.',
      skillsRequired: ['Subnet Division', 'VLSM Allocation', 'Overlap Prevention'],
      estimatedTime: '30 min',
    },
    lessons: [
      {
        id: 'm12-l1',
        title: 'Subnetting & VLSM Engineering Methodology',
        definition:
          'Subnetting divides a larger IP network block into smaller, logically isolated sub-networks by borrowing bits from the host portion to extend the network prefix.',
        simpleExplanation:
          'Instead of letting 200 devices shout in one giant room, subnetting builds walls between Engineering, Finance, HR, IT, and Guests—sizing each room so nobody runs out of seats and no two rooms overlap.',
        technicalExplanation:
          'Fixed-Length Subnet Masking (FLSM) cuts a parent block into equal-sized slices (e.g., four /26 subnets inside a /24). While simple, FLSM wastes space when one team needs 60 hosts and another needs 10.\n\nVariable-Length Subnet Masking (VLSM) solves this by allocating differently sized CIDR blocks inside the same parent network. The strict engineering rule for VLSM is:\n1. Sort all departments from LARGEST host demand to SMALLEST.\n2. For each department needing N hosts, pick the smallest integer h such that 2^h − 2 ≥ N.\n3. Compute prefix = 32 − h and block size = 2^h.\n4. Start the subnet on the next valid boundary multiple of block size (automatically guaranteed if allocated largest-to-smallest!).\n5. Advance the cursor to Broadcast + 1 for the next department.',
        analogy:
          'Cutting plywood sheets for furniture: always cut the largest tabletop panels first, then cut smaller shelves from the remaining offcuts so pieces never run short or overlap.',
        terminology: [
          { term: 'Borrowed Bits (s)', definition: 'Bits shifted from host side to subnet side; creates 2^s equal subnets in FLSM.' },
          { term: 'VLSM', definition: 'Variable-Length Subnet Masking—assigning customized prefix lengths per subnet to minimize wasted IPs.' },
          { term: 'Subnet Overlap', definition: 'Fatal addressing error where two subnets share overlapping IP ranges, breaking routing.' },
        ],
        diagramId: 'm12-vlsm',
        diagramCaption: 'VLSM address-space bar dividing 192.168.10.0/24 largest-first with zero overlap.',
        examples: [
          'Need 60 hosts → 2^6 − 2 = 62 ≥ 60 → /26 (block size 64).',
          'Need 28 hosts → 2^5 − 2 = 30 ≥ 28 → /27 (block size 32).',
          'Need 14 hosts → 2^4 − 2 = 14 ≥ 14 → /28 (block size 16).',
        ],
        formulas: [
          'Minimum host bits h: smallest h where 2^h − 2 ≥ Required_Hosts',
          'Number of equal subnets (FLSM) = 2^(Borrowed_Bits)',
          'Next available subnet boundary = Current_Broadcast + 1 (valid when sorted largest-to-smallest)',
        ],
        workedExamples: [
          {
            title: 'Allocating 60, 28, and 12 Hosts inside 192.168.10.0/24',
            steps: [
              'Sort largest-first: 60 hosts → 28 hosts → 12 hosts.',
              'Dept A (60 hosts): Needs 6 host bits (/26, size 64). Range: 192.168.10.0/26 (.1–.62, bcast .63).',
              'Dept B (28 hosts): Next IP is .64. Needs 5 host bits (/27, size 32). Range: 192.168.10.64/27 (.65–.94, bcast .95).',
              'Dept C (12 hosts): Next IP is .96. Needs 4 host bits (/28, size 16). Range: 192.168.10.96/28 (.97–.110, bcast .111).',
            ],
            result: 'Zero overlaps; 192.168.10.112–.255 preserved for future expansion!',
          },
        ],
        advantages: [
          'Reduces broadcast domain size, isolates Finance/HR traffic via router ACLs, and conserves scarce IPv4 blocks.',
        ],
        limitations: [
          'Allocating smallest-first without tracking alignment boundaries easily creates invalid non-aligned prefixes or overlapping ranges.',
        ],
        commonMistakes: [
          'Trying to start a /26 (block size 64) at .32! A /26 can ONLY start at multiples of 64 (.0, .64, .128, .192).',
          'Forgetting that 2^h − 2 must cover EVERY required host—for 15 hosts, /28 (14 usable) is 1 short, so you must use /27 (30 usable)!',
        ],
        importantFacts: [
          'In FLSM, splitting a /24 into /26 subnets yields 2^2 = 4 subnets of 62 usable hosts each.',
        ],
        knowledgeCheck: {
          id: 'm12-kc1',
          question: 'A department requires 30 usable host IPv4 addresses. Can it fit inside a /27 subnet, or must it use /26?',
          options: [
            'It must use /26 because /27 only has 28 usable hosts',
            'It fits cleanly in /27 because 2^5 − 2 = 30 usable hosts',
            'It fits in /28 because 2^4 = 16',
            'It requires /24',
          ],
          correctIndex: 1,
          explanation: 'A /27 leaves 5 host bits: 2^5 − 2 = 32 − 2 = 30 usable hosts—an exact fit for 30 devices (with zero extra room unless growth is planned).',
        },
      },
    ],
    labTitle: 'NexaTech Multi-Department VLSM Subnet Architect',
    labSummary:
      'Calculate and allocate non-overlapping subnets for Engineering, IT, Guest Wi-Fi, HR, and Finance across multiple parent block scenarios with live programmatic validation.',
    assessment: [
      {
        id: 'm12-a1',
        scenario: 'Engineering needs 50 hosts and HR needs 12 hosts inside 192.168.50.0/24. A technician allocates HR first at 192.168.50.0/28 (.0–.15), then tries to place Engineering at 192.168.50.16/26.',
        question: 'Why does the router reject 192.168.50.16/26?',
        options: [
          'A /26 subnet requires 64 addresses and must align on a multiple of 64 (.0, .64, .128, .192)—.16 is not a /26 boundary',
          'Engineering cannot use /26 for 50 hosts',
          '192.168.50.0/28 only provides 6 hosts',
          'HR must always use a /24 mask',
        ],
        correctIndex: 0,
        hint: 'Check valid network boundaries for a /26 block size of 64.',
        explanation: '192.168.50.16 AND 255.255.255.192 evaluates to 192.168.50.0, overlapping HR’s .0–.15 block! Sorting largest-first (Engineering at .0/26, HR at .64/28) avoids boundary collisions.',
        wrongOptionExplanations: [
          '',
          '/26 offers 62 usable hosts, which easily covers 50 hosts.',
          '/28 provides 14 usable hosts, which covers 12 hosts.',
          'Departments share portions of a /24 via VLSM.',
        ],
      },
      {
        id: 'm12-a2',
        scenario: 'Finance plans to deploy 15 secure workstations plus 1 gateway interface (16 total usable host IPs required).',
        question: 'What is the tightest valid CIDR prefix that accommodates 16 usable hosts?',
        options: ['/29', '/28', '/27', '/26'],
        correctIndex: 1 + 1,
        hint: 'Compute 2^h − 2 for /28 (h=4) vs /27 (h=5).',
        explanation: '/28 provides only 2^4 − 2 = 14 usable IPs (2 short of 16). Therefore you must step up to /27, which provides 2^5 − 2 = 30 usable IPs.',
        wrongOptionExplanations: [
          '/29 yields only 6 usable IPs.',
          '/28 yields 14 usable IPs—15 workstations + 1 gateway = 16, which overflows /28!',
          '',
          '/26 gives 62 usable IPs, which is twice as large as needed.',
        ],
      },
      {
        id: 'm12-a3',
        scenario: 'Using Fixed-Length Subnet Masking (FLSM), you split 10.20.0.0/24 evenly by borrowing 3 host bits (/27).',
        question: 'How many subnets and how many usable hosts per subnet does this produce?',
        options: [
          '6 subnets with 32 usable hosts each',
          '8 subnets with 30 usable hosts each',
          '4 subnets with 62 usable hosts each',
          '16 subnets with 14 usable hosts each',
        ],
        correctIndex: 1,
        hint: 'Subnets = 2^(borrowed bits); Usable hosts = 2^(remaining host bits) − 2.',
        explanation: 'Borrowing 3 bits yields 2^3 = 8 subnets. Leaving 5 host bits (32 − 27) yields 2^5 − 2 = 30 usable hosts per subnet.',
        wrongOptionExplanations: [
          '2^3 is 8 subnets, not 6, and you must subtract 2 for network/broadcast.',
          '',
          '4 subnets × 62 hosts comes from borrowing 2 bits (/26).',
          '16 subnets × 14 hosts comes from borrowing 4 bits (/28).',
        ],
      },
    ],
  },
  {
    id: 13,
    code: 'M13',
    title: 'Welcome to the Future',
    topic: 'IPv6 Fundamentals & Final Network Capstone',
    summary: 'Upgrade NexaTech to 128-bit IPv6 addressing—master zero compression, expansion, address types, and complete the final enterprise architecture capstone.',
    difficulty: 'Advanced',
    xpReward: { lesson: 110, lab: 170, assessment: 180 },
    briefing: {
      companyContext:
        'NexaTech has secured international IoT and cloud expansion contracts. Its IPv4 blocks are stretched tight, and new global partners require native IPv6 reachability.',
      currentProblem:
        'Engineers are intimidated by 128-bit hexadecimal colons, mistyping double-colon compression and confusing Link-Local (fe80::) with Global Unicast (2001::) addresses.',
      incident:
        'Alex Morgan and Sarah Chen promoted you to lead the Phase-2 IPv6 rollout and present NexaTech’s complete next-generation network architecture.',
      yourRole: 'Lead Junior Network Engineer',
      leadCharacter: 'alex',
      managerInstructions:
        'Complete the IPv6 Upgrade Lab—expand, compress, and classify 128-bit addresses, configure dual-stack router/host interfaces, and pass the final NexaTech engineering capstone.',
      objectives: [
        'Explain IPv4 exhaustion and why 128-bit IPv6 (RFC 8200) was introduced.',
        'Apply zero-compression (::) and leading-zero suppression rules accurately.',
        'Identify Global Unicast, Link-Local, Multicast, and Loopback IPv6 addresses.',
        'Synthesize physical topology, switching, VLAN/subnetting, and IPv6 in the Final Assessment.',
      ],
      expectedOutcome:
        'NexaTech’s dual-stack IPv4/IPv6 production architecture verified and Project Network Zero Graduation earned.',
      skillsRequired: ['128-Bit IPv6', 'RFC 5952 Compression', 'Full Network Architecture'],
      estimatedTime: '30 min',
    },
    lessons: [
      {
        id: 'm13-l1',
        title: 'IPv6 Architecture, 128-Bit Hex & Compression Rules',
        definition:
          'IPv6 (RFC 8200) is the next-generation Layer 3 protocol using 128-bit addresses written as eight 16-bit hexadecimal groups (hextets) separated by colons, providing ~3.4 × 10^38 unique addresses.',
        simpleExplanation:
          'IPv4 ran out of 32-bit addresses (~4.3 billion). IPv6 expands addresses to 128 bits written in hexadecimal—giving enough unique addresses to give every device on Earth its own globally routable address without needing NAT hacks.',
        technicalExplanation:
          'An uncompressed IPv6 address has 8 hextets of 4 hexadecimal digits each (8 × 16 = 128 bits), such as 2001:0db8:0000:0000:0000:ff00:0042:8329.\n\nTwo canonical shortening rules (RFC 5952):\n1. Leading-Zero Omission: Remove leading zeros inside each hextet (0db8 → db8, 0000 → 0, 0042 → 42). NEVER remove trailing zeros!\n2. Double-Colon Zero Compression (::): Replace the single longest contiguous sequence of all-zero hextets (at least two 0 hextets) with "::". You may use "::" AT MOST ONCE per address, otherwise expansion becomes ambiguous.\n\nKey IPv6 Address Types:\n• Global Unicast (2000::/3, e.g., 2001:db8::/32 doc prefix): Globally routable Internet addresses.\n• Link-Local (fe80::/10): Auto-configured on every IPv6 interface for local link Neighbor Discovery (replaces ARP) and next-hop routing; never routed off-link.\n• Multicast (ff00::/8): Group delivery; IPv6 eliminates Layer 3 broadcast completely!\n• Loopback (::1/128): Local host diagnostic stack (replaces 127.0.0.1).',
        analogy:
          'Upgrading from a 7-digit local phone system that ran out of numbers to a global 32-character universal identifier where every grain of sand could have its own direct line.',
        terminology: [
          { term: 'Hextet', definition: 'Informal term for one 16-bit (4 hex character) group in an IPv6 address.' },
          { term: 'SLAAC', definition: 'Stateless Address Autoconfiguration—allows IPv6 hosts to generate addresses automatically from Router Advertisements.' },
          { term: 'Dual-Stack', definition: 'Running IPv4 and IPv6 simultaneously on routers and hosts during migration.' },
        ],
        diagramId: 'm13-ipv6',
        diagramCaption: '128-bit IPv6 structure (64-bit Network Prefix + 64-bit Interface ID) and zero-compression flow.',
        examples: [
          '2001:0db8:0000:0000:0000:0000:0000:0001 → 2001:db8::1',
          'fe80:0000:0000:0000:0202:b3ff:fe1e:8329 → fe80::202:b3ff:fe1e:8329 (Link-Local)',
          '0000:0000:0000:0000:0000:0000:0000:0001 → ::1 (Loopback)',
        ],
        formulas: [
          'Total IPv6 addresses = 2^128 ≈ 3.4 × 10^38',
          'Standard LAN prefix = /64 (64-bit Subnet Prefix + 64-bit Interface ID)',
        ],
        workedExamples: [
          {
            title: 'Expanding 2001:db8:a::42:1',
            steps: [
              'Split around "::": Left has 3 hextets (2001, db8, a); Right has 2 hextets (42, 1).',
              'Total explicit hextets = 3 + 2 = 5, so "::" expands to 8 − 5 = 3 all-zero hextets.',
              'Pad every hextet with leading zeros to 4 hex digits.',
            ],
            result: '2001:0db8:000a:0000:0000:0000:0042:0001',
          },
        ],
        advantages: [
          'Virtually inexhaustible address space, simplified fixed 40-byte header for faster router forwarding, no broadcast storms, and built-in Neighbor Discovery / SLAAC.',
        ],
        limitations: [
          'Not directly packet-compatible with IPv4—requires dual-stack or translation/tunneling during transition.',
        ],
        commonMistakes: [
          'Using "::" twice in one address (e.g., 2001::1::2 is ALWAYS invalid because routers cannot know how many zeros go in each gap).',
          'Dropping trailing zeros instead of leading zeros (0040 compresses to 40, NEVER to 4!).',
        ],
        importantFacts: [
          'IPv6 has NO broadcast addresses—tasks formerly handled by IPv4 broadcast or ARP are handled via targeted Multicast (ff02::1 all-nodes, solicited-node multicast).',
        ],
        knowledgeCheck: {
          id: 'm13-kc1',
          question: 'Which compressed notation accurately represents 2001:0db8:0000:0040:0000:0000:0000:0005?',
          options: [
            '2001:db8::4::5',
            '2001:db8:0:40::5',
            '2001:db8::40::5',
            '2001:db8:0:4::5',
          ],
          correctIndex: 1,
          explanation: 'Drop leading zeros (0db8→db8, 0040→40, 0005→5) and compress ONLY the longest contiguous zero run (three 0000 groups → ::), yielding 2001:db8:0:40::5.',
        },
      },
    ],
    labTitle: 'IPv6 Compression, Classification & Dual-Stack Upgrade Lab',
    labSummary:
      'Expand and compress 128-bit IPv6 addresses using RFC 5952 rules, classify Global Unicast / Link-Local / Multicast / Loopback types, and configure NexaTech’s dual-stack gateway.',
    assessment: [
      {
        id: 'm13-a1',
        scenario: 'An engineer enters 2001:db8::1a::2 into NexaTech’s core router CLI, and the parser immediately rejects the address.',
        question: 'Why is 2001:db8::1a::2 syntactically invalid?',
        options: [
          'IPv6 does not allow hexadecimal letters like "a" or "b"',
          'The double-colon "::" compression may appear at most once in an IPv6 address',
          'IPv6 addresses require 10 hextets',
          'Global Unicast addresses cannot end in 2',
        ],
        correctIndex: 1,
        hint: 'Ask yourself: if "::" appears twice, how many zero groups belong in the first gap versus the second?',
        explanation: 'Multiple "::" operators create mathematical ambiguity because the missing zero count could be split in multiple ways across the gaps.',
        wrongOptionExplanations: [
          'Hexadecimal uses digits 0–9 and letters a–f.',
          '',
          'IPv6 uses 8 hextets (8 × 16 = 128 bits).',
          'Any valid interface ID ending (including ::2) is permitted.',
        ],
      },
      {
        id: 'm13-a2',
        scenario: 'Inspecting a newly enabled dual-stack interface on Daniel’s server, you see fe80::1a2b:3cff:fe4d:5e6f/64 alongside 2001:db8:10::10/64.',
        question: 'What role does fe80::1a2b:3cff:fe4d:5e6f serve compared to 2001:db8:10::10?',
        options: [
          'fe80::/10 is a mandatory Link-Local address restricted to the local wire, whereas 2001:db8::/32 is a routable Global Unicast format',
          'fe80::/10 is the global Internet default gateway across continents',
          'fe80::/10 is an IPv6 broadcast address',
          '2001:db8:10::10 is a loopback test address',
        ],
        correctIndex: 0,
        hint: 'Compare fe80::/10 against 2000::/3.',
        explanation: 'Every IPv6 interface generates a fe80::/10 Link-Local address for local Neighbor Discovery and next-hop routing on its directly attached segment; Global Unicast addresses carry traffic across routed networks.',
        wrongOptionExplanations: [
          '',
          'Link-Local packets are never forwarded past a router.',
          'IPv6 has no broadcast; multicast begins with ff00::/8.',
          'IPv6 loopback is ::1/128.',
        ],
      },
      {
        id: 'm13-a3',
        scenario: 'FINAL CAPSTONE: You are presenting NexaTech’s complete enterprise network upgrade across Headquarters (Star access switches → redundant Core Router, RFC 1918 VLSM subnets, NAT + Dual-Stack IPv6) and the London WAN branch.',
        question: 'Which end-to-end architectural statement accurately synthesizes all principles mastered in Project Network Zero?',
        options: [
          'Replace switches with Layer 1 hubs, connect London via 5,500 km Cat6 Ethernet, and use 172.32.0.0/16 as RFC 1918 private space',
          'Wire access desks in Star topology to Layer 2 switches (MAC learning), segment departments via non-overlapping VLSM subnets routed at Layer 3, isolate private RFC 1918 space behind NAT/firewall at the WAN gateway, and deploy Global Unicast + Link-Local IPv6 for expansion',
          'Assign identical MAC and IPv4 addresses to every workstation and disable TCP/UDP encapsulation',
          'Use :: twice per IPv6 interface and broadcast ARP over IPv6',
        ],
        correctIndex: 1,
        hint: 'Verify topology, hardware roles, RFC 1918, VLSM, WAN scope, and IPv6 accuracy.',
        explanation: 'Congratulations! That integrated design correctly applies physical Star access switching, Layer 2 MAC forwarding, non-overlapping Layer 3 VLSM subnets, RFC 1918 + NAT WAN edge security, and standards-compliant IPv6 expansion.',
        wrongOptionExplanations: [
          'Hubs cause collisions, Cat6 maxes out at 100 m, and 172.32/16 is Public (not RFC 1918).',
          '',
          'Duplicate addresses break communication and encapsulation is mandatory for TCP/IP.',
          'Multiple "::" are invalid and IPv6 uses Multicast Neighbor Discovery instead of broadcast ARP.',
        ],
      },
    ],
  },
];
