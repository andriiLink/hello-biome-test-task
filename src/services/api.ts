import mockedData from '@/mockedData.json';

import type { MicroorganismItemType } from '@/types/MicroorganismItemType';

const BASE_URL = 'url for real api';
const USE_MOCKED_DATA = true;

export async function fetchDataFromAPI(): Promise<MicroorganismItemType[] | null>  {
  if (USE_MOCKED_DATA) {
    return mockedData.microorganisms as MicroorganismItemType[];
  }

  try {
    const response = await fetch(BASE_URL);

    if(!response.ok) {
      console.error(`APIs error code: ${response.status}`);
      console.error(`APIs error: ${response.statusText}`);

      return null;
    }

    const dataFromApi = response.json();

    return dataFromApi;
  } catch (error) {
    console.error(error);

    return null;
  }
};
