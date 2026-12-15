import React from 'react';
import {
  BrainCircuit,
  Code2,
  Compass,
  Gauge,
  Users,
  Workflow,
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
  }
};
