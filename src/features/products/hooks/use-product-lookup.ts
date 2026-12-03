import { useQuery } from '@tanstack/react-query';

import { getProductByBarcode } from '../api/get-product';

export function useProductLookup(barcode: string) {
  return useQuery({
    queryKey: ['products', 'lookup', barcode],
    queryFn: ({ signal }) => getProductByBarcode(barcode, signal),

    enabled: Boolean(barcode),
    networkMode: 'always',
    retry: false,
    staleTime: 10 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}
