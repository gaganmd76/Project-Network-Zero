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
    taskScenario: {
      title: 'HQ Gateway NAT & RFC 1918 Cleanup',
      description:
        'NexaTech HQ has 60 internal laptops and printers sharing a single ISP Public IPv4 address (203.0.113.14) on the edge router. During an IP audit, Alex finds four addresses in use: Printer-1 uses 192.168.50.10, Server-B uses 10.0.12.5, Lab-Switch uses 172.20.4.1, and Guest-Box was accidentally set to 172.32.0.10. Meanwhile, a new laptop unplugged from DHCP shows 169.254.44.18, and both 192.168.50.20 and 192.168.50.21 are browsing external websites at the same time through 203.0.113.14.',
    },
    assessment: [
      {
        id: 'm10-a1',
        scenario: 'Alex checks the four audited IPv4 addresses: 192.168.50.10, 10.0.12.5, 172.20.4.1, and 172.32.0.10.',
        question: 'Which address is a PUBLIC IPv4 address outside the RFC 1918 private blocks?',
        options: ['192.168.50.10', '10.0.12.5', '172.20.4.1', '172.32.0.10'],
        correctIndex: 3,
        hint: 'Check the upper limit of the 172.16.0.0 – 172.31.255.255 private block.',
        explanation: 'The 172.16.0.0/12 private block ends at 172.31.255.255, so 172.32.0.10 is a Public IPv4 address.',
        wrongOptionExplanations: [
          '192.168.50.10 is inside RFC 1918 192.168.0.0/16.',
          '10.0.12.5 is inside RFC 1918 10.0.0.0/8.',
          '172.20.4.1 is inside RFC 1918 172.16.0.0/12 (172.16–172.31).',
          '',
        ],
      },
      {
        id: 'm10-a2',
        scenario: 'Workstations 192.168.50.20 and 192.168.50.21 both visit external websites at the same time using the single public IP 203.0.113.14.',
        question: 'How does the gateway router allow both internal private IPs to share one public IP without mixing up replies?',
        options: [
          'It uses NAT/PAT to map each internal IP and port to a unique external port on 203.0.113.14',
          'It broadcasts external web pages to all 60 devices',
          'It tells the ISP to route 192.168.50.0/24 across the public Internet',
          'It turns off the firewall',
        ],
        correctIndex: 0,
        hint: 'Port Address Translation (PAT) uses port numbers to track each session.',
        explanation: 'NAT/PAT translates private internal IP:Port pairs onto unique external ports on 203.0.113.14 and tracks them in a translation table.',
        wrongOptionExplanations: [
          '',
          'Broadcasting replies would expose traffic and break TCP connections.',
          'ISP backbone routers drop private RFC 1918 prefixes.',
          'Disabling the firewall does not translate private IPs.',
        ],
      },
      {
        id: 'm10-a3',
        scenario: 'A newly booted laptop could not reach the DHCP server and now shows IPv4 address 169.254.44.18.',
        question: 'What is 169.254.44.18?',
        options: [
          'A globally routable public IP',
          'An automatic Link-Local (APIPA) fallback address used when DHCP fails',
          'A valid RFC 1918 private gateway IP',
          'An IPv6 loopback address',
        ],
        correctIndex: 1,
        hint: 'Operating systems auto-assign 169.254.0.0/16 when no DHCP server replies.',
        explanation: '169.254.0.0/16 is APIPA (Link-Local), automatically assigned when a device cannot obtain a lease from a DHCP server.',
        wrongOptionExplanations: [
          '169.254.0.0/16 is never routed on the public Internet.',
          '',
          'RFC 1918 ranges are 10/8, 172.16/12, and 192.168/16.',
          'IPv6 loopback is ::1.',
        ],
      },
      {
        id: 'm10-a4',
        scenario: 'A contractor asks why NexaTech can use 192.168.50.0/24 inside HQ even though thousands of other companies also use 192.168.50.0/24 internally.',
        question: 'Why do internal RFC 1918 networks not collide across different companies on the Internet?',
        options: [
          'Private IPs stay internal behind NAT routers and are never advertised on the public Internet',
          'Each company receives a different speed limit from IANA',
          'Switches rewrite 192.168 into MAC addresses on the Internet',
          'Private IPs automatically expire after 24 hours',
        ],
        correctIndex: 0,
        hint: 'RFC 1918 addresses only have meaning inside a local organization.',
        explanation: 'RFC 1918 private addresses are reused locally by many organizations because edge routers translate them via NAT before sending traffic onto the public Internet.',
        wrongOptionExplanations: [
          '',
          'Private address reuse has nothing to do with speed limits.',
          'MAC addresses do not cross the public Internet.',
          'Private IPs do not expire unless set with short DHCP leases locally.',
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
    taskScenario: {
      title: 'Branch Subnet Boundaries & CIDR Check',
      description:
        'Sarah is documenting NexaTech’s branch subnet entries. One server interface is configured as 192.168.40.77 with subnet mask 255.255.255.224 (/27). Another entry on the WAN link connects two routers directly and only needs 2 usable host IPs. A third router config lists the subnet mask 255.255.255.192 without a CIDR slash notation.',
    },
    assessment: [
      {
        id: 'm11-a1',
        scenario: 'The branch server is set to 192.168.40.77 /27 (mask 255.255.255.224, block size 32).',
        question: 'How many usable host IPv4 addresses are in a /27 subnet?',
        options: ['14', '30', '32', '62'],
        correctIndex: 1,
        hint: 'With /27, there are 32 − 27 = 5 host bits. Compute 2^5 − 2.',
        explanation: 'A /27 leaves 5 host bits: 2^5 = 32 total addresses, minus 2 (network and broadcast) = 30 usable host addresses.',
        wrongOptionExplanations: [
          '14 usable hosts is a /28 (4 host bits).',
          '',
          '32 is the total block size before subtracting the network and broadcast addresses.',
          '62 usable hosts is a /26 (6 host bits).',
        ],
      },
      {
        id: 'm11-a2',
        scenario: 'With block size 32, the /27 subnets step by 32 (.0, .32, .64, .96...). The server IP is 192.168.40.77.',
        question: 'What are the Network Address and Broadcast Address for 192.168.40.77/27?',
        options: [
          'Network 192.168.40.0, Broadcast 192.168.40.255',
          'Network 192.168.40.64, Broadcast 192.168.40.95',
          'Network 192.168.40.32, Broadcast 192.168.40.63',
          'Network 192.168.40.64, Broadcast 192.168.40.127',
        ],
        correctIndex: 1,
        hint: '77 falls between 64 and 96, so the next subnet begins at .96.',
        explanation: '77 sits inside the .64 block (64 through 95), making .64 the Network Address and .95 the Broadcast Address.',
        wrongOptionExplanations: [
          '.0–.255 is a /24 subnet.',
          '',
          '77 is past .63, so it belongs to the next block.',
          '.64–.127 has 64 addresses (/26), not 32 (/27).',
        ],
      },
      {
        id: 'm11-a3',
        scenario: 'The WAN link between two routers needs a standard subnet with at least 2 usable host addresses and minimal waste.',
        question: 'Which CIDR prefix provides the smallest standard subnet with 2 usable host IPs?',
        options: ['/28', '/29', '/30', '/32'],
        correctIndex: 2,
        hint: 'Find h where 2^h − 2 = 2, then compute 32 − h.',
        explanation: 'A /30 leaves 2 host bits: 2^2 − 2 = 2 usable host addresses—an exact match for a 2-router link.',
        wrongOptionExplanations: [
          '/28 gives 14 usable hosts, wasting 12.',
          '/29 gives 6 usable hosts, wasting 4.',
          '',
          '/32 represents a single host IP (1 address total).',
        ],
      },
      {
        id: 'm11-a4',
        scenario: 'The third router shows dotted-decimal mask 255.255.255.192.',
        question: 'What is 255.255.255.192 in CIDR notation?',
        options: ['/24', '/25', '/26', '/27'],
        correctIndex: 2,
        hint: '255.255.255 = 24 bits; 192 = 128 + 64 (2 more 1-bits).',
        explanation: 'The first three octets contribute 24 ones, and 192 (11000000) adds 2 more ones: 24 + 2 = /26.',
        wrongOptionExplanations: [
          '/24 is 255.255.255.0.',
          '/25 is 255.255.255.128.',
          '',
          '/27 is 255.255.255.224.',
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
    taskScenario: {
      title: 'Three-Department VLSM Plan inside 192.168.50.0/24',
      description:
        'NexaTech is splitting the single block 192.168.50.0/24 across three departments using Variable Length Subnet Masking (VLSM): Engineering needs 55 usable host IPs, IT needs 25 usable host IPs, and Finance needs 16 usable host IPs (15 PCs plus 1 router gateway). Sarah asks you to size each subnet cleanly without wasting space or overlapping any IP range.',
    },
    assessment: [
      {
        id: 'm12-a1',
        scenario: 'You are about to allocate subnets for Engineering (55 hosts), IT (25 hosts), and Finance (16 hosts) inside 192.168.50.0/24.',
        question: 'In VLSM, in what order should you allocate the three subnets so their boundaries align cleanly?',
        options: [
          'Largest first: Engineering (55) → IT (25) → Finance (16)',
          'Smallest first: Finance (16) → IT (25) → Engineering (55)',
          'Alphabetical order: Engineering → Finance → IT',
          'Give all three departments a /24 subnet',
        ],
        correctIndex: 0,
        hint: 'Always cut the largest block first in VLSM.',
        explanation: 'Sorting largest-to-smallest guarantees every smaller subnet starts on a clean multiple of its block size with zero overlap.',
        wrongOptionExplanations: [
          '',
          'Allocating smallest-first causes misaligned boundaries or overlap when placing larger blocks.',
          'Alphabetical order ignores host size requirements.',
          'Three /24 blocks cannot fit inside a single /24 block.',
        ],
      },
      {
        id: 'm12-a2',
        scenario: 'Engineering comes first and needs 55 usable host IPs starting at 192.168.50.0.',
        question: 'Which CIDR prefix fits 55 usable hosts, and what is the first IP available for the next department (IT)?',
        options: [
          '/26 (62 usable); next subnet starts at 192.168.50.64',
          '/27 (30 usable); next subnet starts at 192.168.50.32',
          '/25 (126 usable); next subnet starts at 192.168.50.128',
          '/28 (14 usable); next subnet starts at 192.168.50.16',
        ],
        correctIndex: 0,
        hint: 'A /26 has 6 host bits (62 usable) and uses 64 addresses (.0 through .63).',
        explanation: '55 hosts fit inside a /26 (2^6 − 2 = 62 usable). It spans .0–.63, so IT starts immediately after at 192.168.50.64.',
        wrongOptionExplanations: [
          '',
          '/27 only gives 30 usable IPs, which is too small for 55 hosts.',
          '/25 is twice as large as needed and wastes space.',
          '/28 only gives 14 usable IPs.',
        ],
      },
      {
        id: 'm12-a3',
        scenario: 'Next, IT needs 25 usable host IPs starting at 192.168.50.64.',
        question: 'Which subnet range satisfies IT’s 25-host requirement?',
        options: [
          '192.168.50.64/28 (14 usable, .64–.79)',
          '192.168.50.64/27 (30 usable, .64–.95)',
          '192.168.50.64/26 (62 usable, .64–.127)',
          '192.168.50.32/27 (30 usable, .32–.63)',
        ],
        correctIndex: 1,
        hint: 'Check 2^5 − 2 = 30 usable hosts for /27 starting at .64.',
        explanation: 'A /27 provides 30 usable hosts (enough for 25) and spans 32 addresses from .64 through .95.',
        wrongOptionExplanations: [
          '/28 only has 14 usable IPs, short of 25.',
          '',
          '/26 gives 62 usable IPs—too large for 25.',
          '.32–.63 overlaps Engineering’s .0–.63 block.',
        ],
      },
      {
        id: 'm12-a4',
        scenario: 'Finally, Finance needs 16 usable IPs (15 PCs + 1 router gateway) starting at 192.168.50.96.',
        question: 'Why must Finance use /27 instead of /28?',
        options: [
          '/28 only provides 14 usable IPs (2 short of 16), whereas /27 provides 30 usable IPs',
          '/28 cannot start at .96',
          '/28 is only used for Wi-Fi networks',
          'Routers do not support /28',
        ],
        correctIndex: 0,
        hint: 'Remember to subtract 2 for network and broadcast: 2^4 − 2 = 14.',
        explanation: 'A /28 has 16 total addresses, which leaves only 14 usable host IPs after subtracting network and broadcast—2 short of 16. Stepping up to /27 gives 30 usable IPs.',
        wrongOptionExplanations: [
          '',
          '96 is a multiple of 16, so /28 aligns cleanly there—it just lacks enough usable host IPs.',
          '/28 works on any wired or wireless subnet.',
          'All standard routers support /28.',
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
    taskScenario: {
      title: 'Dual-Stack IPv6 Server & Router Rollout',
      description:
        'NexaTech is enabling IPv6 on Daniel’s Build Server alongside IPv4. The server interface receives two IPv6 addresses: 2001:0db8:0000:0040:0000:0000:0000:0005/64 (Global Unicast) and fe80::1a2b:3cff:fe4d:5e6f/64 (Link-Local). When configuring the router CLI, a teammate accidentally typed 2001:db8::1a::2, which the router rejected immediately. Meanwhile, Daniel tests local loopback connectivity on the server using IPv6.',
    },
    assessment: [
      {
        id: 'm13-a1',
        scenario: 'You need to shorten the server’s Global Unicast IPv6 address 2001:0db8:0000:0040:0000:0000:0000:0005 using RFC 5952 rules.',
        question: 'Which compressed IPv6 address is valid and accurate?',
        options: [
          '2001:db8::4::5',
          '2001:db8:0:40::5',
          '2001:db8::40::5',
          '2001:db8:0:4::5',
        ],
        correctIndex: 1,
        hint: 'Drop leading zeros (not trailing zeros like 0040 → 40) and use "::" only once for the longest run of zeros.',
        explanation: 'Omitting leading zeros gives 2001:db8:0:40:0:0:0:5, and compressing the longest three-group zero run gives 2001:db8:0:40::5.',
        wrongOptionExplanations: [
          'You cannot drop trailing zeros (0040 is 40, not 4) or use "::" twice.',
          '',
          'Using "::" twice makes expansion ambiguous.',
          '0040 compresses to 40—dropping trailing zeros changes the number.',
        ],
      },
      {
        id: 'm13-a2',
        scenario: 'The router CLI immediately rejected the teammate’s entry 2001:db8::1a::2.',
        question: 'Why is 2001:db8::1a::2 invalid?',
        options: [
          'Double-colon "::" compression may only be used once in an IPv6 address',
          'Hexadecimal letters like "a" and "b" are forbidden in IPv6',
          'IPv6 addresses are 32 bits long',
          'IPv6 does not allow colons',
        ],
        correctIndex: 0,
        hint: 'If "::" appears twice, routers cannot tell how many zero groups go in each gap.',
        explanation: 'Using "::" more than once is forbidden because it is impossible to know how many all-zero hextets belong in each gap.',
        wrongOptionExplanations: [
          '',
          'Hexadecimal uses 0–9 and a–f.',
          'IPv6 addresses are 128 bits long (IPv4 is 32 bits).',
          'IPv6 separates its eight 16-bit groups with colons.',
        ],
      },
      {
        id: 'm13-a3',
        scenario: 'Daniel sees fe80::1a2b:3cff:fe4d:5e6f/64 alongside 2001:db8:0:40::5/64 on the server’s network interface.',
        question: 'What is the purpose of the fe80:: Link-Local address?',
        options: [
          'It is used only on the local link for Neighbor Discovery and local routing and is never forwarded past a router',
          'It is the server’s public Internet address across the globe',
          'It is an IPv6 broadcast address sent to the entire world',
          'It is an IPv4 fallback address like 169.254',
        ],
        correctIndex: 0,
        hint: 'The name "Link-Local" tells you how far it can travel.',
        explanation: 'Addresses starting with fe80:: are Link-Local—auto-configured on every IPv6 interface for local-wire communication and never routed off the local link.',
        wrongOptionExplanations: [
          '',
          '2001:db8::/32 (2000::/3) is Global Unicast for routed networks, not fe80::.',
          'IPv6 has no broadcast addresses at all.',
          '169.254 is IPv4 APIPA.',
        ],
      },
      {
        id: 'm13-a4',
        scenario: 'Daniel runs a quick ping on the Build Server to verify its own IPv6 stack locally (just like 127.0.0.1 in IPv4).',
        question: 'Which IPv6 address is the local Loopback address?',
        options: ['::1', 'fe80::1', 'ff02::1', '2001::1'],
        correctIndex: 0,
        hint: 'All 127 leading bits are 0, and the final bit is 1.',
        explanation: '::1 (0000:0000:0000:0000:0000:0000:0000:0001) is the IPv6 Loopback address, replacing 127.0.0.1.',
        wrongOptionExplanations: [
          '',
          'fe80::1 is a Link-Local address.',
          'ff02::1 is the all-nodes Multicast address.',
          '2001::1 is a Global Unicast address.',
        ],
      },
    ],
  },
];
