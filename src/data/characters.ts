import { CharacterId, CharacterProfile } from '../types/network';

export const CHARACTERS: Record<CharacterId, CharacterProfile> = {
  alex: {
    id: 'alex',
    name: 'Alex Morgan',
    role: 'Network Operations Manager',
    initials: 'AM',
    accentColor: 'text-sky-400',
    bio: 'Leads NexaTech infrastructure strategy, approves network rollouts, and assigns engineering missions.',
  },
  sarah: {
    id: 'sarah',
    name: 'Sarah Chen',
    role: 'Senior Network Engineer',
    initials: 'SC',
    accentColor: 'text-cyan-400',
    bio: 'Specializes in switching, routing, subnet architecture, and IPv6 migration across NexaTech sites.',
  },
  daniel: {
    id: 'daniel',
    name: 'Daniel Reed',
    role: 'Systems Administrator',
    initials: 'DR',
    accentColor: 'text-emerald-400',
    bio: 'Maintains internal application servers, DNS/DHCP infrastructure, and packet capture diagnostics.',
  },
  maya: {
    id: 'maya',
    name: 'Maya Patel',
    role: 'IT Support Engineer',
    initials: 'MP',
    accentColor: 'text-amber-400',
    bio: 'Handles workstation connectivity, floor cabling, wireless access issues, and endpoint onboarding.',
  },
};
