import type { MicroorganismItemType } from '@/types/MicroorganismItemType';
import React from 'react';

interface Props {
  microorganismItem: MicroorganismItemType,
}

export const MicroorganismCard: React.FC<Props> = ({ microorganismItem }) => {
  const { name, type, abundance, role } = microorganismItem;

  return (
    <div className='
      flex flex-col lg:flex-row 
      justify-between
      p-10 
      border-brown-100 border-1 rounded-lg
      bg-orange-100
    '>
      <div className='flex flex-row justify-between lg:flex-col lg:justify-center lg:w-1/4'>
        <div className='lg:hidden'>Name:</div>
        <div>{name}</div>
      </div>

      <div className='flex flex-row justify-between lg:flex-col lg:justify-center lg:w-1/12 text-center'>
        <div className='lg:hidden'>Type:</div>
        <div>{type}</div>
      </div>
    
      <div className='flex flex-row justify-between lg:flex-col lg:justify-center lg:w-1/12 text-center'>
        <div className='lg:hidden'>Abundance:</div>
        <div>{`${abundance}%`}</div>
      </div>
    
      <div className='flex flex-row justify-between lg:flex-col lg:justify-center lg:w-1/12 text-center'>
        <div className='lg:hidden'>Role:</div>
        <div>{role}</div>
      </div>
    </div>
  );
};
