export type Flavor<T, FlavorT> = T & { __flavor?: FlavorT }
export type Brand<T, BrandT> = T & { __brand: BrandT }
