
import { sdk } from "../lib/medusa";

export const getProducts = async () => {
  const { products } = await sdk.store.product.list(
    {
      limit: 20,
      fields: "*variants.calculated_price",
    } as any
  );

  
console.log(
  "CMV MARKET PRODUCT PRICES:",
  JSON.stringify(
    products.map((product) => ({
      product: product.title,
      variants: product.variants?.map((variant) => ({
        sku: variant.sku,
        variant: variant.title,
        amount: variant.calculated_price?.calculated_amount,
        currency: variant.calculated_price?.currency_code,
      })),
    })),
    null,
    2
  )
);


  return products;
};
