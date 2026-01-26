import { z } from 'zod';

const stringToBoolean = z.string().transform(value => value === 'true');

const numberWithFallback = z.preprocess(
  (val) => (val === '' ? 0 : val),
  z.coerce.number()
);

export const DealSchema = z.object({
  objectId: z.string(),
  discount: numberWithFallback,
  dineIn: stringToBoolean,
  lightning: stringToBoolean,
  qtyLeft: numberWithFallback,
  open: z.string().optional(),
  close: z.string().optional(),
  start: z.string().optional(),
  end: z.string().optional(),
});

export const RestaurantSchema = z.object({
  objectId: z.string(),
  name: z.string(),
  address1: z.string(),
  suburb: z.string(),
  cuisines: z.array(z.string()),
  imageLink: z.string(),
  open: z.string(),
  close: z.string(),
  deals: z.array(DealSchema),
});

export const ApiResponseSchema = z.object({
  restaurants: z.array(RestaurantSchema),
});

export type Deal = z.infer<typeof DealSchema>;
export type Restaurant = z.infer<typeof RestaurantSchema>;

export function parseApiResponse(data: unknown) {
  return ApiResponseSchema.parse(data);
}

