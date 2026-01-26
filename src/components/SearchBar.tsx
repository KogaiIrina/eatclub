import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import FilterModal from './FilterModal';
import FilterChip from './FilterChip';
import { FilterState } from './RestaurantList';
import { toggleArrayItem } from '@/lib/utils';

interface Props {
  filters: FilterState;
  onUpdateFilters: (updates: Partial<FilterState>) => void;
  onToggleCuisine: (cuisine: string) => void;
  allCuisines: string[];
  allSuburbs: string[];
}

export default function SearchBar({
  filters,
  onUpdateFilters,
  onToggleCuisine,
  allCuisines,
  allSuburbs
}: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleBlur = () => {
    if (!filters.searchTerm) {
      setIsExpanded(false);
    }
  };

  const removeFilter = (type: 'cuisine' | 'offer' | 'suburb', value: string) => {
    if (type === 'cuisine') {
      onToggleCuisine(value);
    } else if (type === 'offer') {
      onUpdateFilters({ offerTypes: toggleArrayItem(filters.offerTypes, value) });
    } else {
      onUpdateFilters({ suburbs: toggleArrayItem(filters.suburbs, value) });
    }
  }

  const hasActiveFilters = filters.cuisines.length > 0 || filters.offerTypes.length > 0 || filters.suburbs.length > 0;

  return (
    <div className="bg-[#f5f2ed] pb-4">
      <div className="px-4 py-3 md:px-0 max-w-7xl mx-auto flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {(!isExpanded && !filters.searchTerm) ? (
            <button
              onClick={handleExpand}
              className="flex items-center justify-start gap-4 text-gray-900 hover:opacity-100 transition-all h-12 px-4 rounded-xl hover:bg-gray-100 hover:shadow-md w-[200px] md:w-[400px]"
            >
              <Search size={20} />
              <span className="font-medium tracking-[0.15em] text-sm uppercase">SEARCH</span>
            </button>
          ) : (
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                ref={inputRef}
                type="text"
                placeholder="e.g. chinese, pizza"
                className="flex bg-transparent rounded-xl transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus:shadow-md focus:bg-white focus:outline-none focus:ring-0 h-12 px-5 w-[200px] md:w-[400px] text-base pl-[52px]"
                value={filters.searchTerm}
                onChange={(event) => onUpdateFilters({ searchTerm: event.target.value })}
                onBlur={handleBlur}
              />
              {filters.searchTerm && (
                <button
                  onClick={() => {
                    onUpdateFilters({ searchTerm: '' });
                    inputRef.current?.focus();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 p-1"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          )}

          <div className="flex items-center gap-6 md:gap-8">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-3 text-gray-900 hover:opacity-70 transition-opacity"
            >
              <SlidersHorizontal size={22} />
              <span className="font-medium tracking-[0.15em] text-sm uppercase">FILTER</span>
            </button>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200">
            {filters.offerTypes.map(type => (
              <FilterChip key={`offer-${type}`} label={type} onRemove={() => removeFilter('offer', type)} />
            ))}
            {filters.suburbs.map(suburb => (
              <FilterChip key={`suburb-${suburb}`} label={suburb} onRemove={() => removeFilter('suburb', suburb)} />
            ))}
            {filters.cuisines.map(cuisine => (
              <FilterChip key={`cuisine-${cuisine}`} label={cuisine} onRemove={() => removeFilter('cuisine', cuisine)} />
            ))}
          </div>
        )}
      </div>

      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        allCuisines={allCuisines}
        allSuburbs={allSuburbs}
        filters={filters}
        onUpdateFilters={onUpdateFilters}
      />
    </div>
  )
}
