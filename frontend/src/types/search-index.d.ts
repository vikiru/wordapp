// The build generates this asset after source-only checks can run.
declare module '@/data/search-index.json' {
  import type { SearchHit } from '@/features/search/config';

  const index: {
    version: number;
    docs: SearchHit[];
    chunks: Record<string, string>;
  };
  export default index;
}
