import React from 'react';
import { Mission01LinkLab } from './Mission01LinkLab';
import { Mission02ScopeLab } from './Mission02ScopeLab';
import { Mission03TopologyLab } from './Mission03TopologyLab';
import { Mission04HardwareLab } from './Mission04HardwareLab';
import { Mission05ModelsLab } from './Mission05ModelsLab';
import { Mission06EncapsulationLab } from './Mission06EncapsulationLab';
import { Mission07PacketInspectorLab } from './Mission07PacketInspectorLab';
import { Mission08MacTableLab } from './Mission08MacTableLab';
import { Mission09Ipv4ConfigLab } from './Mission09Ipv4ConfigLab';
import { Mission10PublicPrivateNatLab } from './Mission10PublicPrivateNatLab';
import { Mission11SubnetCidrLab } from './Mission11SubnetCidrLab';
import { Mission12VlsmSubnetLab } from './Mission12VlsmSubnetLab';
import { Mission13Ipv6UpgradeLab } from './Mission13Ipv6UpgradeLab';

interface LabDispatcherProps {
  missionId: number;
  isCompleted: boolean;
  onComplete: () => void;
}

export const LabDispatcher: React.FC<LabDispatcherProps> = ({
  missionId,
  isCompleted,
  onComplete,
}) => {
  switch (missionId) {
    case 1:
      return <Mission01LinkLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 2:
      return <Mission02ScopeLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 3:
      return <Mission03TopologyLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 4:
      return <Mission04HardwareLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 5:
      return <Mission05ModelsLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 6:
      return <Mission06EncapsulationLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 7:
      return <Mission07PacketInspectorLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 8:
      return <Mission08MacTableLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 9:
      return <Mission09Ipv4ConfigLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 10:
      return <Mission10PublicPrivateNatLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 11:
      return <Mission11SubnetCidrLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 12:
      return <Mission12VlsmSubnetLab isCompleted={isCompleted} onComplete={onComplete} />;
    case 13:
      return <Mission13Ipv6UpgradeLab isCompleted={isCompleted} onComplete={onComplete} />;
    default:
      return null;
  }
};
