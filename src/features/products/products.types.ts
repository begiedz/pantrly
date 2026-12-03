export type ApiProduct = Partial<{
  code: string;
  product_name: string;
  product_name_pl: string;
  brands: string;
  quantity: string;
  categories_tags: string[];
  image_front_url: string;
}>;

export type ApiProductResponse = {
  status: 'success' | 'success_with_warnings' | 'success_with_errors' | 'failure';
  product?: ApiProduct;
};
