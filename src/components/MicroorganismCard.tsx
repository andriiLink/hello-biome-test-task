import type { MicroorganismItemType } from '@/types/MicroorganismItemType';
import React from 'react';

interface Props {
  microorganismItem: MicroorganismItemType,
}

export const MicroorganismCard: React.FC<Props> = ({ microorganismItem }) => {
  const { id, name, type, abundance, role } = microorganismItem;

  return (
    <div>
      <div>{name}</div>
      <div>{type}</div>
      <div>{abundance}</div>
      <div>{role}</div>
    </div>
  );
};