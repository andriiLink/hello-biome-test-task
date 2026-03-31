'use client';

import { MicroorganismItemType } from "@/types/MicroorganismItemType";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export const FilterSortBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const handleSetSorting = (value: MicroorganismItemType['abundance']) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('sort', value.toString());

    router.push(`${pathname}?${newSearchParams.toString()}`);
  };

  const handleSetSortOrder = () => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    let nextOrder: 'asc' | 'desc' | undefined = undefined;
    const currentOrder = searchParams.get('sortOrder') || undefined;

    if (!currentOrder) {
      nextOrder = 'asc';
      newSearchParams.set('sortOrder', nextOrder);
    } else if (currentOrder === 'asc') {
      nextOrder = 'desc';
      newSearchParams.set('sortOrder', nextOrder);
    } else {
      nextOrder = undefined;
    }

    router.push(`?${newSearchParams.toString()}`);
  };

  const handleSetFiltering = (value: MicroorganismItemType['type']) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('filter', value.toString());

    router.push(`${pathname}?${newSearchParams.toString()}`);
  };

  return (
    <div>
      <div onClick={() => {handleSetSorting}}></div>
      <div onClick={() => {handleSetSortOrder}}></div>
      <div onClick={() => {handleSetFiltering}}></div>
    </div>
  );
};
