import { SubnetDetails } from '../types/network';

export function isValidIpv4(ip: string): boolean {
  const trimmed = ip.trim();
  const parts = trimmed.split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d{1,3}$/.test(part)) return false;
    if (part.length > 1 && part.startsWith('0')) return false;
    const num = Number(part);
    return num >= 0 && num <= 255;
  });
}

export function ipToInt(ip: string): number {
  const parts = ip.trim().split('.').map(Number);
  return (((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0);
}

export function intToIp(intVal: number): string {
  const u = intVal >>> 0;
  return [
    (u >>> 24) & 255,
    (u >>> 16) & 255,
    (u >>> 8) & 255,
    u & 255,
  ].join('.');
}

export function intToBinary32(val: number): string {
  const bin = (val >>> 0).toString(2).padStart(32, '0');
  return `${bin.slice(0, 8)}.${bin.slice(8, 16)}.${bin.slice(16, 24)}.${bin.slice(24, 32)}`;
}

export function ipToBinary(ip: string): string {
  if (!isValidIpv4(ip)) return '';
  return intToBinary32(ipToInt(ip));
}

export function cidrToMaskInt(cidr: number): number {
  if (cidr <= 0) return 0;
  if (cidr >= 32) return 0xffffffff >>> 0;
  return (0xffffffff << (32 - cidr)) >>> 0;
}

export function cidrToMask(cidr: number): string {
  if (cidr < 0 || cidr > 32 || !Number.isInteger(cidr)) return 'Invalid';
  return intToIp(cidrToMaskInt(cidr));
}

export function maskToCidr(mask: string): number | null {
  if (!isValidIpv4(mask)) return null;
  const intVal = ipToInt(mask);
  const bin = intVal.toString(2).padStart(32, '0');
  if (!/^1*0*$/.test(bin)) return null;
  const firstZero = bin.indexOf('0');
  return firstZero === -1 ? 32 : firstZero;
}

export function calculateSubnet(ip: string, cidr: number): SubnetDetails | null {
  if (!isValidIpv4(ip) || cidr < 0 || cidr > 32 || !Number.isInteger(cidr)) {
    return null;
  }

  const ipInt = ipToInt(ip);
  const maskInt = cidrToMaskInt(cidr);
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;
  const totalAddresses = Math.pow(2, 32 - cidr);

  let usableHosts = 0;
  let firstUsable = intToIp(networkInt);
  let lastUsable = intToIp(broadcastInt);

  if (cidr <= 30) {
    usableHosts = totalAddresses - 2;
    firstUsable = intToIp((networkInt + 1) >>> 0);
    lastUsable = intToIp((broadcastInt - 1) >>> 0);
  } else if (cidr === 31) {
    usableHosts = 2; // RFC 3021 point-to-point
    firstUsable = intToIp(networkInt);
    lastUsable = intToIp(broadcastInt);
  } else {
    usableHosts = 1; // /32 host route
    firstUsable = intToIp(networkInt);
    lastUsable = intToIp(networkInt);
  }

  return {
    ip: intToIp(ipInt),
    cidr,
    mask: intToIp(maskInt),
    wildcardMask: intToIp(wildcardInt),
    networkAddress: intToIp(networkInt),
    broadcastAddress: intToIp(broadcastInt),
    firstUsable,
    lastUsable,
    totalAddresses,
    usableHosts,
    ipBinary: intToBinary32(ipInt),
    maskBinary: intToBinary32(maskInt),
    networkBinary: intToBinary32(networkInt),
  };
}

export function isSameSubnet(ipA: string, ipB: string, cidr: number): boolean {
  if (!isValidIpv4(ipA) || !isValidIpv4(ipB)) return false;
  const maskInt = cidrToMaskInt(cidr);
  return ((ipToInt(ipA) & maskInt) >>> 0) === ((ipToInt(ipB) & maskInt) >>> 0);
}

export function classifyIpv4Address(ip: string): {
  category: 'Private (RFC 1918)' | 'Public' | 'Loopback' | 'Link-Local (APIPA)' | 'Invalid';
  detail: string;
} {
  if (!isValidIpv4(ip)) {
    return { category: 'Invalid', detail: 'Not a valid dotted-decimal IPv4 address.' };
  }
  const parts = ip.split('.').map(Number);
  const [a, b] = parts;

  if (a === 10) {
    return {
      category: 'Private (RFC 1918)',
      detail: '10.0.0.0/8 — Reserved for private internal networks (Class A private block).',
    };
  }
  if (a === 172 && b >= 16 && b <= 31) {
    return {
      category: 'Private (RFC 1918)',
      detail: '172.16.0.0/12 — Reserved for private internal networks (172.16.0.0 – 172.31.255.255).',
    };
  }
  if (a === 192 && b === 168) {
    return {
      category: 'Private (RFC 1918)',
      detail: '192.168.0.0/16 — Reserved for private internal networks (Class C private block).',
    };
  }
  if (a === 127) {
    return {
      category: 'Loopback',
      detail: '127.0.0.0/8 — Host loopback range used for local stack diagnostics.',
    };
  }
  if (a === 169 && b === 254) {
    return {
      category: 'Link-Local (APIPA)',
      detail: '169.254.0.0/16 — Automatic Private IP Addressing when DHCP fails.',
    };
  }
  return {
    category: 'Public',
    detail: 'Globally routable IPv4 address outside RFC 1918 and special-use local blocks.',
  };
}

export interface DepartmentRequirement {
  id: string;
  name: string;
  requiredHosts: number;
}

export interface DepartmentAllocationInput {
  id: string;
  networkAddress: string;
  cidr: string;
  subnetMask: string;
  firstUsable: string;
  lastUsable: string;
  broadcastAddress: string;
}

export interface DepartmentValidationResult {
  id: string;
  valid: boolean;
  errors: string[];
  rangeStart?: number;
  rangeEnd?: number;
}

export function validateVlsmPlan(
  parentNetworkIp: string,
  parentCidr: number,
  requirements: DepartmentRequirement[],
  inputs: Record<string, DepartmentAllocationInput>
): {
  allValid: boolean;
  results: Record<string, DepartmentValidationResult>;
  overlapPairs: Array<[string, string]>;
} {
  const parentSubnet = calculateSubnet(parentNetworkIp, parentCidr);
  const parentStart = parentSubnet ? ipToInt(parentSubnet.networkAddress) : 0;
  const parentEnd = parentSubnet ? ipToInt(parentSubnet.broadcastAddress) : 0xffffffff;

  const results: Record<string, DepartmentValidationResult> = {};
  const validRanges: Array<{ id: string; name: string; start: number; end: number }> = [];

  for (const req of requirements) {
    const entry = inputs[req.id];
    const errors: string[] = [];

    if (!entry) {
      results[req.id] = { id: req.id, valid: false, errors: ['Allocation fields are incomplete.'] };
      continue;
    }

    const cidrNum = Number(entry.cidr.replace('/', '').trim());
    if (!Number.isInteger(cidrNum) || cidrNum < 8 || cidrNum > 30) {
      errors.push('CIDR prefix must be an integer between /8 and /30.');
    }

    if (!isValidIpv4(entry.networkAddress)) {
      errors.push('Network address is not a valid IPv4 address.');
    }

    if (errors.length === 0) {
      const calc = calculateSubnet(entry.networkAddress, cidrNum);
      if (!calc) {
        errors.push('Unable to compute subnet boundaries.');
      } else {
        if (calc.networkAddress !== entry.networkAddress.trim()) {
          errors.push(
            `${entry.networkAddress} is not a valid /${cidrNum} network boundary (expected ${calc.networkAddress}).`
          );
        }
        if (calc.usableHosts < req.requiredHosts) {
          errors.push(
            `/${cidrNum} provides only ${calc.usableHosts} usable hosts, fewer than the ${req.requiredHosts} required.`
          );
        }
        if (entry.subnetMask.trim() !== calc.mask) {
          errors.push(`Subnet mask for /${cidrNum} should be ${calc.mask}.`);
        }
        if (entry.firstUsable.trim() !== calc.firstUsable) {
          errors.push(`First usable host should be ${calc.firstUsable}.`);
        }
        if (entry.lastUsable.trim() !== calc.lastUsable) {
          errors.push(`Last usable host should be ${calc.lastUsable}.`);
        }
        if (entry.broadcastAddress.trim() !== calc.broadcastAddress) {
          errors.push(`Broadcast address should be ${calc.broadcastAddress}.`);
        }

        const startInt = ipToInt(calc.networkAddress);
        const endInt = ipToInt(calc.broadcastAddress);
        if (startInt < parentStart || endInt > parentEnd) {
          errors.push(
            `Subnet ${calc.networkAddress}/${cidrNum} falls outside parent block ${parentNetworkIp}/${parentCidr}.`
          );
        }

        validRanges.push({ id: req.id, name: req.name, start: startInt, end: endInt });
        results[req.id] = {
          id: req.id,
          valid: errors.length === 0,
          errors,
          rangeStart: startInt,
          rangeEnd: endInt,
        };
        continue;
      }
    }

    results[req.id] = { id: req.id, valid: false, errors };
  }

  const overlapPairs: Array<[string, string]> = [];
  for (let i = 0; i < validRanges.length; i++) {
    for (let j = i + 1; j < validRanges.length; j++) {
      const a = validRanges[i];
      const b = validRanges[j];
      if (a.start <= b.end && b.start <= a.end) {
        overlapPairs.push([a.name, b.name]);
        results[a.id].valid = false;
        results[a.id].errors.push(`Overlaps with ${b.name} subnet range.`);
        results[b.id].valid = false;
        results[b.id].errors.push(`Overlaps with ${a.name} subnet range.`);
      }
    }
  }

  const allValid =
    requirements.every((r) => results[r.id]?.valid) && overlapPairs.length === 0;

  return { allValid, results, overlapPairs };
}

export function isValidMac(mac: string): boolean {
  return /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/.test(mac.trim());
}

export function expandIpv6(address: string): string | null {
  const clean = address.trim().toLowerCase();
  if (!clean) return null;

  const doubleColonParts = clean.split('::');
  if (doubleColonParts.length > 2) return null;

  let groups: string[] = [];

  if (doubleColonParts.length === 2) {
    const left = doubleColonParts[0] ? doubleColonParts[0].split(':') : [];
    const right = doubleColonParts[1] ? doubleColonParts[1].split(':') : [];
    const missing = 8 - (left.length + right.length);
    if (missing < 1) return null;
    groups = [...left, ...Array(missing).fill('0000'), ...right];
  } else {
    groups = clean.split(':');
    if (groups.length !== 8) return null;
  }

  const normalized: string[] = [];
  for (const g of groups) {
    if (!/^[0-9a-f]{1,4}$/.test(g)) return null;
    normalized.push(g.padStart(4, '0'));
  }
  return normalized.join(':');
}

export function compressIpv6(address: string): string | null {
  const expanded = expandIpv6(address);
  if (!expanded) return null;

  const stripped = expanded.split(':').map((g) => g.replace(/^0+/, '') || '0');

  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;

  for (let i = 0; i < 8; i++) {
    if (stripped[i] === '0') {
      if (curStart === -1) curStart = i;
      curLen++;
      if (curLen > bestLen) {
        bestStart = curStart;
        bestLen = curLen;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  }

  if (bestLen < 2) {
    return stripped.join(':');
  }

  const left = stripped.slice(0, bestStart).join(':');
  const right = stripped.slice(bestStart + bestLen).join(':');
  return `${left}::${right}`;
}

export function classifyIpv6(address: string): {
  type: 'Loopback' | 'Unspecified' | 'Link-Local' | 'Multicast' | 'Unique Local' | 'Global Unicast' | 'Invalid';
  explanation: string;
} {
  const expanded = expandIpv6(address);
  if (!expanded) {
    return { type: 'Invalid', explanation: 'Not a valid 128-bit IPv6 hexadecimal address.' };
  }
  if (expanded === '0000:0000:0000:0000:0000:0000:0000:0001') {
    return { type: 'Loopback', explanation: '::1/128 identifies the local host stack (equivalent to 127.0.0.1 in IPv4).' };
  }
  if (expanded === '0000:0000:0000:0000:0000:0000:0000:0000') {
    return { type: 'Unspecified', explanation: '::/128 represents the absence of an address during initialization.' };
  }
  const firstHextet = parseInt(expanded.slice(0, 4), 16);
  if ((firstHextet & 0xffc0) === 0xfe80) {
    return { type: 'Link-Local', explanation: 'fe80::/10 is mandatory on IPv6 interfaces for local link neighbor discovery and is non-routable.' };
  }
  if ((firstHextet & 0xff00) === 0xff00) {
    return { type: 'Multicast', explanation: 'ff00::/8 addresses deliver packets to a group of subscribed interfaces (IPv6 replaces broadcast with multicast).' };
  }
  if ((firstHextet & 0xfe00) === 0xfc00) {
    return { type: 'Unique Local', explanation: 'fc00::/7 (commonly fd00::/8) is reserved for private local routing inside an organization.' };
  }
  if ((firstHextet & 0xe000) === 0x2000) {
    return { type: 'Global Unicast', explanation: '2000::/3 (commonly 2001:: or 2600::) is globally unique and routable across the public IPv6 internet.' };
  }
  return { type: 'Global Unicast', explanation: 'Valid 128-bit IPv6 address outside reserved loopback/link-local/multicast blocks.' };
}
