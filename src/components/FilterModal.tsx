import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { toggleArrayItem } from '@/lib/utils';
import { OFFER_TYPE_OPTIONS } from '@/lib/constants';
import { FilterState } from './RestaurantList';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  allCuisines: string[];
  allSuburbs: string[];
  filters: FilterState;
  onUpdateFilters: (updates: Partial<FilterState>) => void;
}

export default function FilterModal({ isOpen, onClose, allCuisines, allSuburbs, filters, onUpdateFilters }: Props) {
  const [localCuisines, setLocalCuisines] = useState(filters.cuisines);
  const [localOfferTypes, setLocalOfferTypes] = useState(filters.offerTypes);
  const [localSuburbs, setLocalSuburbs] = useState(filters.suburbs);
  const [isOfferTypeExpanded, setIsOfferTypeExpanded] = useState(true);
  const [isSuburbsExpanded, setIsSuburbsExpanded] = useState(true);
  const [isCuisinesExpanded, setIsCuisinesExpanded] = useState(true);
  const wasOpen = useRef(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen && !wasOpen.current) {
      setLocalCuisines(filters.cuisines);
      setLocalOfferTypes(filters.offerTypes);
      setLocalSuburbs(filters.suburbs);
      closeButtonRef.current?.focus();
    }
    wasOpen.current = isOpen;
  }, [isOpen, filters.cuisines, filters.offerTypes, filters.suburbs]);
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key !== 'Tab' || !modalRef.current) return;

    const focusableElements = modalRef.current.querySelectorAll(
      'button, input, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }, []);

  if (!isOpen) return null;

  const toggleCuisine = (cuisine: string) => {
    setLocalCuisines(prev => toggleArrayItem(prev, cuisine));
  };

  const toggleOfferType = (type: string) => {
    setLocalOfferTypes(prev => toggleArrayItem(prev, type));
  };

  const toggleSuburb = (suburb: string) => {
    setLocalSuburbs(prev => toggleArrayItem(prev, suburb));
  };

  const handleReset = () => {
    setLocalCuisines([]);
    setLocalOfferTypes([]);
    setLocalSuburbs([]);
  };

  const handleSave = () => {
    onUpdateFilters({
      cuisines: localCuisines,
      offerTypes: localOfferTypes,
      suburbs: localSuburbs,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="filter-modal-title"
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={modalRef}
        onKeyDown={handleKeyDown}
        className="bg-white w-full max-w-md md:max-w-4xl rounded-2xl md:rounded-3xl shadow-2xl flex flex-col max-h-[90vh]"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 id="filter-modal-title" className="text-2xl font-normal text-gray-900">Filters</h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="px-3 py-1 rounded hover:bg-gray-100 transition-colors border border-gray-200 text-sm"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div>
            <button
              type="button"
              onClick={() => setIsOfferTypeExpanded(!isOfferTypeExpanded)}
              className="flex items-center justify-between w-full text-lg font-medium mb-4"
              aria-expanded={isOfferTypeExpanded}
              aria-controls="offer-type-content"
            >
              <span>Offer type</span>
              {isOfferTypeExpanded ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
            </button>

            {isOfferTypeExpanded && (
              <div id="offer-type-content" className="space-y-4 pl-2">
                {OFFER_TYPE_OPTIONS.map(type => (
                  <label key={type} className="flex items-center gap-3 cursor-pointer">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${localOfferTypes.includes(type) ? 'bg-black border-black' : 'border-gray-300'}`}>
                      {localOfferTypes.includes(type) && <div className="w-2.5 h-2.5 bg-white rounded-sm" />}
                    </div>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={localOfferTypes.includes(type)}
                      onChange={() => toggleOfferType(type)}
                      aria-label={`Filter by ${type}`}
                    />
                    <span className="text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <hr className="border-gray-100" />

          <div>
            <button
              type="button"
              onClick={() => setIsSuburbsExpanded(!isSuburbsExpanded)}
              className="flex items-center justify-between w-full text-lg font-medium mb-4"
              aria-expanded={isSuburbsExpanded}
              aria-controls="suburbs-content"
            >
              <span>Suburbs</span>
              {isSuburbsExpanded ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
            </button>

            {isSuburbsExpanded && (
              <div id="suburbs-content" className="space-y-3">
                {allSuburbs.map(suburb => (
                  <button
                    type="button"
                    key={suburb}
                    onClick={() => toggleSuburb(suburb)}
                    className="flex items-center justify-between cursor-pointer py-2 hover:bg-gray-50 rounded-lg px-2 -mx-2 w-full text-left"
                    aria-pressed={localSuburbs.includes(suburb)}
                  >
                    <span className="text-gray-700">{suburb}</span>
                    {localSuburbs.includes(suburb) && <div className="w-2 h-2 rounded-full bg-black" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <hr className="border-gray-100" />

          <div>
            <button
              type="button"
              onClick={() => setIsCuisinesExpanded(!isCuisinesExpanded)}
              className="flex items-center justify-between w-full text-lg font-medium mb-4"
              aria-expanded={isCuisinesExpanded}
              aria-controls="cuisines-content"
            >
              <span>Cuisines</span>
              {isCuisinesExpanded ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
            </button>

            {isCuisinesExpanded && (
              <div id="cuisines-content" className="space-y-3">
                {allCuisines.map(cuisine => (
                  <button
                    type="button"
                    key={cuisine}
                    onClick={() => toggleCuisine(cuisine)}
                    className="flex items-center justify-between cursor-pointer py-2 hover:bg-gray-50 rounded-lg px-2 -mx-2 w-full text-left"
                    aria-pressed={localCuisines.includes(cuisine)}
                  >
                    <span className="text-gray-700">{cuisine}</span>
                    {localCuisines.includes(cuisine) && <div className="w-2 h-2 rounded-full bg-black" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 py-3 px-6 rounded-full border border-gray-300 font-medium hover:bg-gray-50 transition-colors uppercase tracking-wider text-sm"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 py-3 px-6 rounded-full bg-[var(--color-text-dark)] text-white font-medium hover:opacity-90 transition-opacity uppercase tracking-wider text-sm"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
