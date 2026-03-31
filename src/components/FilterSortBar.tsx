'use client';

import { useRouter, useSearchParams, usePathname } from "next/navigation";

import { MicroorganismItemType } from "@/types/MicroorganismItemType";

export const FilterSortBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  // const handleSetSorting = (value: MicroorganismItemType['abundance']) => {
  //   const newSearchParams = new URLSearchParams(searchParams.toString());
  //   newSearchParams.set('sort', value.toString());

  //   router.push(`${pathname}?${newSearchParams.toString()}`);
  // };

  const handleSetSortOrder = (value: 'asc' | 'desc' | undefined) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());

    if (!value) {
      newSearchParams.delete('sortOrder');
    } else {
      newSearchParams.set('sortOrder', value.toString());
    } 

    router.push(`?${newSearchParams.toString()}`);
  };

  const handleSetFiltering = (value: MicroorganismItemType['type']) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    
    if (!value) {
      newSearchParams.delete('filter');
      console.log(newSearchParams)
    } else {
      newSearchParams.set('filter', value.toString());
    }

    router.push(`${pathname}?${newSearchParams.toString()}`);
  };

  return (
    <div className='
      flex flex-row 
      justify-between
      px-10
      py-6
      border-brown-100 border-1 rounded-lg
      bg-orange-200
    '>
      <div className='hidden lg:flex flex-col w-1/4 justify-center'>
        Name:
      </div>

      <div className='flex flex-col items-center'>
        <label htmlFor="types">Type:</label>
        <select 
          id='types' 
          name='types'
          onChange={
            (e) => handleSetFiltering(e.target.value as MicroorganismItemType['type'])
          }
        >
          <option value="">All types</option>
          <option value="bacteria">Bacteria</option>
          <option value="fungi">Fungi</option>
        </select>
      </div>

      <div className='flex flex-col items-center'>
        <label htmlFor="abundances">Abundance:</label>
        <select 
          id="abundances" 
          name="abundances"
          onChange={
            (e) => handleSetSortOrder(e.target.value as 'asc' | 'desc') 
          }
        >
          <option value="">No order</option>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      <div className='hidden lg:flex flex-col justify-center w-1/11 text-center'>
        Role:
      </div>
    </div>
  );
};
