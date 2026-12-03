import { homepage, name, version } from '@root/package.json';
import { apiGet, HttpError } from '@/lib/http';
import type { ApiProductResponse } from '../products.types';

const BASE_URL = __DEV__
  ? 'https://world.openfoodfacts.net/api/v3'
  : 'https://world.openfoodfacts.org/api/v3';

const USER_AGENT = `${name}/${version} (${homepage})`;

const FIELDS = [
  'code',
  'product_name',
  'product_name_pl',
  'brands',
  'quantity',
  'categories_tags',
  'image_front_url',
].join(',');

export async function getProductByBarcode(
  barcode: string,
  signal?: AbortSignal,
): Promise<ApiProductResponse | null> {
  const endpoint = new URL(`${BASE_URL}/product/${encodeURIComponent(barcode.trim())}`);

  endpoint.searchParams.set('fields', FIELDS);

  try {
    return await apiGet<ApiProductResponse>(endpoint.toString(), {
      signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': USER_AGENT,
        ...(__DEV__ && {
          Authorization: `Basic ${btoa('off:off')}`,
        }),
      },
    });
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      return null;
    }

    throw error;
  }
}
