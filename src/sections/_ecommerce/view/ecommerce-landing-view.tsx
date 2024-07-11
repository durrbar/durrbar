'use client';

import type { IProductItem, IProductBrand, IProductCategory } from 'src/types/product';

import { _testimonials } from 'src/_mock/zone';

import { EcommerceTestimonial } from '../testimonial';
import {
  EcommerceLandingHero,
  EcommerceLandingCategories,
  EcommerceLandingTopProducts,
  EcommerceLandingSpecialOffer,
  EcommerceLandingHotDealToday,
  EcommerceLandingFeaturedBrands,
  EcommerceLandingPopularProducts,
  EcommerceLandingFeaturedProducts,
} from '../landing';

// ----------------------------------------------------------------------

type Props = {
  products: IProductItem[];
  categories: IProductCategory[];
  brand: IProductBrand;
};

export default function EcommerceLandingView({ products, categories, brand }: Props) {
  return (
    <>
      <EcommerceLandingHero products={products.slice(3, 8)} />

      <EcommerceLandingCategories categories={categories} />

      <EcommerceLandingHotDealToday products={products} />

      <EcommerceLandingFeaturedProducts products={products} />

      <EcommerceLandingSpecialOffer />

      <EcommerceLandingFeaturedBrands products={products} brand={brand} />

      <EcommerceLandingPopularProducts products={products} />

      <EcommerceLandingTopProducts products={products} />

      <EcommerceTestimonial testimonials={_testimonials} />
    </>
  );
}
