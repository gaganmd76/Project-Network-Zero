import React, { useMemo, useState } from 'react';
import {
  calculateSubnet,
  DepartmentAllocationInput,
  DepartmentRequirement,
  ipToInt,
  validateVlsmPlan,
} from '../../utils/networkMath';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

interface ScenarioConfig {
  id: 'hq' | 'expansion';
  label: string;
  parentIp: string;
  parentCidr: number;
  departments: DepartmentRequirement[];
}

const SCENARIOS: Record<'hq' | 'expansion', ScenarioConfig> = {
  hq: {
    id: 'hq',
    label: 'HQ Block: 192.168.10.0/24',
    parentIp: '192.168.10.0',
    parentCidr: 24,
    departments: [
      { id: 'eng', name: 'Engineering', requiredHosts: 60 },
      { id: 'it', name: 'IT Department', requiredHosts: 28 },
      { id: 'guest', name: 'Guest Network', requiredHosts: 25 },
      { id: 'hr', name: 'Human Resources', requiredHosts: 14 },
      { id: 'fin', name: 'Finance', requiredHosts: 10 },
    ],
  },
  expansion: {
    id: 'expansion',
    label: 'Branch Block: 10.50.0.0/23',
    parentIp: '10.50.0.0',
    parentCidr: 23,
    departments: [
      { id: 'eng', name: 'Engineering', requiredHosts: 120 },
      { id: 'it', name: 'IT Department', requiredHosts: 60 },
      { id: 'guest', name: 'Guest Network', requiredHosts: 50 },
      { id: 'hr', name: 'Human Resources', requiredHosts: 28 },
      { id: 'fin', name: 'Finance', requiredHosts: 12 },
    ],
  },
};

function makeEmptyInputs(depts: DepartmentRequirement[]): Record<string, DepartmentAllocationInput> {
  const out: Record<string, DepartmentAllocationInput> = {};
  for (const d of depts) {
    out[d.id] = {
      id: d.id,
      networkAddress: '',
      cidr: '',
      subnetMask: '',
      firstUsable: '',
      lastUsable: '',
      broadcastAddress: '',
    };
  }
  return out;
}

export const Mission12VlsmSubnetLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [scenarioKey, setScenarioKey] = useState<'hq' | 'expansion'>('hq');
  const scenario = SCENARIOS[scenarioKey];
  const [inputs, setInputs] = useState<Record<string, DepartmentAllocationInput>>(() =>
    makeEmptyInputs(SCENARIOS.hq.departments)
  );
  const [checked, setChecked] = useState(false);

  const validation = useMemo(
    () => validateVlsmPlan(scenario.parentIp, scenario.parentCidr, scenario.departments, inputs),
    [scenario, inputs]
  );

  // Visual utilization blocks inside parent range
  const parentDetails = useMemo(
    () => calculateSubnet(scenario.parentIp, scenario.parentCidr)!,
    [scenario]
  );

  const allocatedSegments = useMemo(() => {
    const parentStart = ipToInt(parentDetails.networkAddress);
    const total = parentDetails.totalAddresses;
    return scenario.departments
      .map((d) => {
        const entry = inputs[d.id];
        const cidrNum = Number(entry?.cidr.replace('/', '').trim());
        if (!entry || !Number.isInteger(cidrNum) || cidrNum < 8 || cidrNum > 30) return null;
        const calc = calculateSubnet(entry.networkAddress, cidrNum);
        if (!calc) return null;
        const start = ipToInt(calc.networkAddress);
        const leftPct = Math.max(0, Math.min(100, ((start - parentStart) / total) * 100));
        const widthPct = Math.max(2, Math.min(100 - leftPct, (calc.totalAddresses / total) * 100));
        return {
          id: d.id,
          name: d.name,
          cidr: cidrNum,
          leftPct,
          widthPct,
          valid: validation.results[d.id]?.valid ?? false,
        };
      })
      .filter(Boolean) as Array<{
      id: string;
      name: string;
      cidr: number;
      leftPct: number;
      widthPct: number;
      valid: boolean;
    }>;
  }, [inputs, parentDetails, scenario, validation]);

  const switchScenario = (key: 'hq' | 'expansion') => {
    setScenarioKey(key);
    setInputs(makeEmptyInputs(SCENARIOS[key].departments));
    setChecked(false);
  };

  const updateField = (
    deptId: string,
    field: keyof DepartmentAllocationInput,
    value: string
  ) => {
    setInputs((prev) => ({
      ...prev,
      [deptId]: { ...prev[deptId], [field]: value },
    }));
    setChecked(false);
  };

  const handleVerifyPlan = () => {
    setChecked(true);
    if (validation.allValid) {
      onComplete();
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Multi-Department VLSM Subnet Architect
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Allocate non-overlapping subnets inside{' '}
              <span className="font-mono text-sky-500 font-semibold">
                {scenario.parentIp}/{scenario.parentCidr}
              </span>{' '}
              ({parentDetails.totalAddresses} total addresses). Largest host requirement first prevents boundary collisions.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {(['hq', 'expansion'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => switchScenario(k)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors whitespace-nowrap ${
                  scenarioKey === k
                    ? 'border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {SCENARIOS[k].label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Address Space Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Address Space Map ({parentDetails.networkAddress} – {parentDetails.broadcastAddress})</span>
            {isCompleted && (
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">Lab Completed</span>
            )}
          </div>
          <div className="relative h-9 w-full rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 overflow-hidden">
            {allocatedSegments.map((seg) => (
              <div
                key={seg.id}
                style={{ left: `${seg.leftPct}%`, width: `${seg.widthPct}%` }}
                title={`${seg.name} (/${seg.cidr})`}
                className={`absolute top-0 bottom-0 border-r border-slate-950/50 flex items-center justify-center text-[10px] font-mono truncate px-1 ${
                  seg.valid
                    ? 'bg-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                    : 'bg-sky-500/30 text-sky-900 dark:text-sky-200'
                }`}
              >
                {seg.name.split(' ')[0]} /{seg.cidr}
              </div>
            ))}
          </div>
        </div>

        {/* Department Input Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <tr>
                <th className="py-2 pr-2 font-medium">Department</th>
                <th className="py-2 px-2 font-medium">Hosts</th>
                <th className="py-2 px-2 font-medium">Network Address</th>
                <th className="py-2 px-2 font-medium">CIDR</th>
                <th className="py-2 px-2 font-medium">Subnet Mask</th>
                <th className="py-2 px-2 font-medium">First Usable</th>
                <th className="py-2 px-2 font-medium">Last Usable</th>
                <th className="py-2 pl-2 font-medium">Broadcast</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {scenario.departments.map((dept) => {
                const entry = inputs[dept.id];
                const res = validation.results[dept.id];
                return (
                  <React.Fragment key={dept.id}>
                    <tr>
                      <td className="py-2.5 pr-2 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {dept.name}
                      </td>
                      <td className="py-2.5 px-2 font-mono tabular-nums text-sky-600 dark:text-sky-400 font-semibold">
                        {dept.requiredHosts}
                      </td>
                      <td className="py-2 px-1.5">
                        <input
                          type="text"
                          aria-label={`${dept.name} Network Address`}
                          placeholder={scenario.parentIp}
                          value={entry?.networkAddress ?? ''}
                          onChange={(e) => updateField(dept.id, 'networkAddress', e.target.value)}
                          className="w-32 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 font-mono text-xs text-slate-900 dark:text-slate-100"
                        />
                      </td>
                      <td className="py-2 px-1.5">
                        <input
                          type="text"
                          aria-label={`${dept.name} CIDR`}
                          placeholder="/26"
                          value={entry?.cidr ?? ''}
                          onChange={(e) => updateField(dept.id, 'cidr', e.target.value)}
                          className="w-14 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 font-mono text-xs text-slate-900 dark:text-slate-100"
                        />
                      </td>
                      <td className="py-2 px-1.5">
                        <input
                          type="text"
                          aria-label={`${dept.name} Subnet Mask`}
                          placeholder="255.255.255.192"
                          value={entry?.subnetMask ?? ''}
                          onChange={(e) => updateField(dept.id, 'subnetMask', e.target.value)}
                          className="w-32 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 font-mono text-xs text-slate-900 dark:text-slate-100"
                        />
                      </td>
                      <td className="py-2 px-1.5">
                        <input
                          type="text"
                          aria-label={`${dept.name} First Usable`}
                          placeholder="First IP"
                          value={entry?.firstUsable ?? ''}
                          onChange={(e) => updateField(dept.id, 'firstUsable', e.target.value)}
                          className="w-28 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 font-mono text-xs text-slate-900 dark:text-slate-100"
                        />
                      </td>
                      <td className="py-2 px-1.5">
                        <input
                          type="text"
                          aria-label={`${dept.name} Last Usable`}
                          placeholder="Last IP"
                          value={entry?.lastUsable ?? ''}
                          onChange={(e) => updateField(dept.id, 'lastUsable', e.target.value)}
                          className="w-28 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 font-mono text-xs text-slate-900 dark:text-slate-100"
                        />
                      </td>
                      <td className="py-2 pl-1.5">
                        <input
                          type="text"
                          aria-label={`${dept.name} Broadcast Address`}
                          placeholder="Broadcast"
                          value={entry?.broadcastAddress ?? ''}
                          onChange={(e) => updateField(dept.id, 'broadcastAddress', e.target.value)}
                          className="w-28 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 font-mono text-xs text-slate-900 dark:text-slate-100"
                        />
                      </td>
                    </tr>
                    {checked && res && !res.valid && (
                      <tr>
                        <td colSpan={8} className="pb-2 text-[11px] text-rose-500">
                          {dept.name}: {res.errors.join(' · ')}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {checked && (
          <FeedbackPanel
            variant={validation.allValid ? 'success' : 'warning'}
            title={
              validation.allValid
                ? 'VLSM Addressing Plan Verified — Zero Overlaps'
                : 'Subnet Validation Found Errors'
            }
            message={
              validation.allValid
                ? `All five NexaTech departments fit inside ${scenario.parentIp}/${scenario.parentCidr} with valid CIDR boundaries, sufficient host capacities, and zero overlapping ranges.`
                : 'Review the per-department diagnostics above. Remember: 2^h − 2 must meet or exceed required hosts, and each subnet must start on a multiple of its block size.'
            }
          />
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleVerifyPlan}
            className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Validate Complete Subnet Plan
          </button>
          <button
            type="button"
            onClick={() => {
              setInputs(makeEmptyInputs(scenario.departments));
              setChecked(false);
            }}
            className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap"
          >
            Clear Allocation Sheet
          </button>
        </div>
      </div>
    </div>
  );
};
