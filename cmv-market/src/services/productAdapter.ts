
import type { StoreProduct } from "@medusajs/types";
import type { Product } from "../data/mockData";

export const adaptMedusaProduct = (
  product: StoreProduct
): Product => {
  const variants = product.variants ?? [];
  const firstVariant = variants[0];

  const calculatedPrice =
    firstVariant?.calculated_price?.calculated_amount ?? 0;

  const currency =
    firstVariant?.calculated_price?.currency_code?.toUpperCase() ?? "EUR";

  const images =
    product.images?.map((image) => image.url) ?? [];

  const options = product.options ?? [];

  const getOptionValues = (optionTitle: string) => {
    const option = options.find(
      (item) => item.title?.toLowerCase() === optionTitle.toLowerCase()
    );

    return option?.values?.map((value) => value.value) ?? [];
  };

  return {
    id: product.id,
    name: product.title,
    brand: "Unbranded",
    price: calculatedPrice,
    currency,
    rating: 0,
    reviewCount: 0,
    image: product.thumbnail ?? images[0] ?? "",
    images,
    category: product.categories?.[0]?.handle ?? "uncategorized",
    colors: getOptionValues("Color"),
    sizes: getOptionValues("Size"),

    variants: variants.map((variant) => ({
      id: variant.id,
      options: Object.fromEntries(
        (variant.options ?? []).map((option) => {
          const productOption = options.find(
            (item) => item.id === option.option_id
          );

          return [
            productOption?.title ?? option.option_id,
            option.value,
          ];
        })
      ),
    })),

    inStock: variants.length > 0,
    description: product.description ?? "",
    specs: {
      SKU: firstVariant?.sku ?? "N/A",
      Currency: currency,
      Variants: String(variants.length),
    },
  };
};
