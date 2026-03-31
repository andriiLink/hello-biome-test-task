export interface MicroorganismItemType {
  id: number,
  name: string,
  type: 'bacteria' | 'fungi',
  abundance: number,
  role: 'beneficial' | 'neutral' | 'pathogenic',
};
