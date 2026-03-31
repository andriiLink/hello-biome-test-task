import type { MicroorganismItemType } from '@/types/MicroorganismItemType';
import { fetchDataFromAPI } from '@/services/api';
import { FilterSortBar } from '@/components/FilterSortBar';
import { MicroorganismCard } from '@/components/MicroorganismCard';

export default async function Home({ 
  searchParams 
}: {searchParams: Promise<{
  filter?: MicroorganismItemType['type'],
  sortOrder?: 'asc' | 'desc',
}>}) {
  const dataFromAPI = await fetchDataFromAPI();

  const { filter, sortOrder } = await searchParams;

  const handlePrepareData = (
      filter: MicroorganismItemType['type'] | undefined,
      sortOrder: 'asc' | 'desc' | undefined, 
    ) => {

    if (dataFromAPI === null) {
      return null;
    }

    let dataToPrepare = [...dataFromAPI];

    if (filter) {
      dataToPrepare = dataToPrepare.filter(item => item.type === filter)
    };

    if (sortOrder) {
      switch (sortOrder) {
        case 'asc':
          dataToPrepare = dataToPrepare
            .sort((item1, item2) => item1.abundance - item2.abundance);
        
          break;

        case 'desc':
          dataToPrepare = dataToPrepare
            .sort((item1, item2) => item2.abundance - item1.abundance);

          break;
      }
    };

    return dataToPrepare;
  }

  const preparedData = handlePrepareData(filter, sortOrder);

  console.log(preparedData);

  if (!preparedData) {
    return (
      <div>Something went wrong</div>
    );
  }

  if(preparedData.length === 0) {
    return (
      <div>No items were found :/</div>
    );
  }

  return (
    <div className='flex flex-col gap-5'>
      <div className='mx-10 sticky top-25 z-10 bg-background'>
        <FilterSortBar />
      </div>

      <div className='flex flex-col gap-5 mx-10'>
        {
          preparedData.map((item) => {
            return (
              <MicroorganismCard key={item.id} microorganismItem={item} />
            );
          })
        }
      </div>
    </div>
  );
}
