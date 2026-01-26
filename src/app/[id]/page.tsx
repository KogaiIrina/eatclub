'use client';

import { useParams } from "next/navigation";
import { useRestaurants } from "@/hooks/useRestaurants";
import { notFound } from "next/navigation";
import { Clock, MapPin, ArrowLeft } from "lucide-react";
import RestaurantImage from "@/components/RestaurantImage";
import Link from "next/link";

import RestaurantStatus from "@/components/RestaurantStatus";
import RestaurantDealsList from "@/components/RestaurantDealsList";
import { isRestaurantOpen } from "@/lib/utils";

export default function RestaurantDetail() {
  const params = useParams();
  const id = params.id as string;
  const { data: restaurants = [], isLoading, error } = useRestaurants();

  const restaurant = restaurants.find(r => r.objectId === id);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Failed to load restaurant</h2>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    notFound();
  }

  const isOpen = isRestaurantOpen(restaurant);

  return (
    <div className="min-h-screen pb-20 pt-4 md:pt-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span className="text-sm font-medium">Back to all restaurants</span>
        </Link>

        <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 mb-6 md:mb-8">
          <Link href={`/?suburb=${encodeURIComponent(restaurant.suburb)}`} className="hover:text-gray-900 hover:underline">
            {restaurant.suburb}
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{restaurant.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal text-gray-900 mb-6 leading-tight">
              {restaurant.name}
            </h1>

            <div className="flex items-start gap-3 mb-6">
              <MapPin className="mt-1 text-lime-700" size={20} />
              <p className="text-gray-600 font-light text-lg">
                {restaurant.address1}, {restaurant.suburb}
              </p>
            </div>


            <div className="flex items-start gap-3 mb-6">
              <Clock className="mt-1 text-lime-700" size={20} />
              <div>
                <RestaurantStatus restaurant={restaurant} />
                {!isOpen && (
                  <p className="text-gray-400 text-sm mt-1">• Reopens at {restaurant.open}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative aspect-[16/9] md:aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-sm">
              <RestaurantImage
                src={restaurant.imageLink}
                alt={restaurant.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-3">
              <RestaurantDealsList deals={restaurant.deals || []} restaurant={restaurant} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
