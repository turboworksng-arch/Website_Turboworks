import React from 'react';
import {
  BrainCircuit,
  Cctv,
  Code2,
  Compass,
  Gauge,
  Network,
  Server,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { ServiceIconName } from '../../data/services';

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  name,
  className = 'h-5 w-5',
}) => {
  switch (name) {
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'network':
      return <Network className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'cctv':
      return <Cctv className={className} aria-hidden="true" />;
  }
};
