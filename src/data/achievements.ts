import { AchievementDefinition } from '../types/network';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-connection',
    title: 'First Connection',
    description: 'Established NexaTech’s very first working workstation-to-workstation link.',
    criteriaText: 'Complete Mission 01',
    iconName: 'Cable',
    checkUnlocked: (p) => p.completedMissionIds.includes(1),
  },
  {
    id: 'network-designer',
    title: 'Network Designer',
    description: 'Architected resilient physical and logical office topologies that survive node failures.',
    criteriaText: 'Complete Mission 03',
    iconName: 'Network',
    checkUnlocked: (p) => p.completedMissionIds.includes(3),
  },
  {
    id: 'hardware-specialist',
    title: 'Hardware Specialist',
    description: 'Correctly deployed hubs, switches, routers, modems, and access points inside NexaTech.',
    criteriaText: 'Complete Mission 04',
    iconName: 'Cpu',
    checkUnlocked: (p) => p.completedMissionIds.includes(4),
  },
  {
    id: 'protocol-explorer',
    title: 'Protocol Explorer',
    description: 'Mastered the OSI 7-layer model, TCP/IP suite, and layer-by-layer encapsulation.',
    criteriaText: 'Complete Missions 05 and 06',
    iconName: 'Layers',
    checkUnlocked: (p) =>
      p.completedMissionIds.includes(5) && p.completedMissionIds.includes(6),
  },
  {
    id: 'packet-detective',
    title: 'Packet Detective',
    description: 'Inspected wire captures to distinguish Ethernet frames, IP packets, TCP segments, and UDP datagrams.',
    criteriaText: 'Complete Mission 07',
    iconName: 'Search',
    checkUnlocked: (p) => p.completedMissionIds.includes(7),
  },
  {
    id: 'mac-investigator',
    title: 'MAC Address Investigator',
    description: 'Traced Layer 2 switch CAM tables, unicast forwarding, and broadcast behavior.',
    criteriaText: 'Complete Mission 08',
    iconName: 'Fingerprint',
    checkUnlocked: (p) => p.completedMissionIds.includes(8),
  },
  {
    id: 'ipv4-administrator',
    title: 'IPv4 Administrator',
    description: 'Configured valid 32-bit IPv4 host addressing and separated RFC 1918 private networks from public NAT.',
    criteriaText: 'Complete Missions 09 and 10',
    iconName: 'Globe',
    checkUnlocked: (p) =>
      p.completedMissionIds.includes(9) && p.completedMissionIds.includes(10),
  },
  {
    id: 'cidr-tactician',
    title: 'CIDR Tactician',
    description: 'Decoded binary subnet masks and CIDR prefixes to determine network and broadcast boundaries.',
    criteriaText: 'Complete Mission 11',
    iconName: 'Binary',
    checkUnlocked: (p) => p.completedMissionIds.includes(11),
  },
  {
    id: 'subnetting-specialist',
    title: 'Subnetting Specialist',
    description: 'Designed a zero-overlap multi-department subnet plan for all NexaTech divisions.',
    criteriaText: 'Complete Mission 12',
    iconName: 'Grid',
    checkUnlocked: (p) => p.completedMissionIds.includes(12),
  },
  {
    id: 'ipv6-explorer',
    title: 'IPv6 Explorer',
    description: 'Compressed, expanded, classified, and configured 128-bit IPv6 addresses for next-gen expansion.',
    criteriaText: 'Complete Mission 13',
    iconName: 'Sparkles',
    checkUnlocked: (p) => p.completedMissionIds.includes(13),
  },
  {
    id: 'perfectionist-engineer',
    title: 'Zero-Defect Engineer',
    description: 'Achieved 100% assessment accuracy across at least 5 completed missions.',
    criteriaText: 'Score 100% on 5+ mission assessments',
    iconName: 'ShieldCheck',
    checkUnlocked: (p) => {
      const perfectCount = Object.values(p.missionRecords).filter(
        (r) => r.assessmentPassed && r.totalQuestions > 0 && r.bestScore === r.totalQuestions
      ).length;
      return perfectCount >= 5;
    },
  },
  {
    id: 'network-zero-graduate',
    title: 'Network Zero Graduate',
    description: 'Completed every NexaTech mission from initial cabling through IPv6 architecture.',
    criteriaText: 'Complete all 13 missions',
    iconName: 'Award',
    checkUnlocked: (p) => p.completedMissionIds.length >= 13,
  },
];
