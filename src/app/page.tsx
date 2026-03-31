import type { MicroorganismItemType } from '@/types/MicroorganismItemType';
import { fetchDataFromAPI } from '@/services/api';
import { FilterSortBar } from '@/components/FilterSortBar';
import { MicroorganismCard } from '@/components/MicroorganismCard';

export default async function Home({ 
  searchParams 
}: {searchParams: Promise<{
  sort?: MicroorganismItemType['abundance'],
  sortOrder?: 'asc' | 'desc',
  filter?: MicroorganismItemType['type'],
}>}) {
  const dataFromAPI = await fetchDataFromAPI();

  const { sort, sortOrder, filter } = await searchParams;

  const handlePrepareData = (
      sort: MicroorganismItemType['abundance'] | undefined, 
      sortOrder: 'asc' | 'desc' | undefined, 
      filter: MicroorganismItemType['type'] | undefined,
    ) => {

    if (dataFromAPI === null) {
      return null;
    }

    let dataToPrepare = [...dataFromAPI];

    if (sort) {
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

    if (filter) {
      dataToPrepare = dataToPrepare.filter(item => item.type === filter)
    };

    return dataToPrepare;
  }

  const preparedData = handlePrepareData(sort, sortOrder, filter);

  console.log(preparedData);

  if (!preparedData) {
    return (
      <div>Something went wrong</div>
    );
  }

  return (
    <div>
      <FilterSortBar />
      <div>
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

// ношпа рис гречка роліні в атб а в стіку квашену капусту і помідори, синій лосось сухарі, масло 1часник
