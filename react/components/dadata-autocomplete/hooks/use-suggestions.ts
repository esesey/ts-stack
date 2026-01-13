import { AddressSuggestion, getSuggestAddress } from "@/api/dadata/address";
import { CitySuggestion, getSuggestCity } from "@/api/dadata/city";
import { OkvedSuggestion, getSuggestOkved } from "@/api/dadata/okved";
import { CountrySuggestion, getSuggestCountry } from "@/api/dadata/country";

import { debounce } from "@/lib/utils/debounce";
import { useState, useCallback } from "react";

export type DadataAutocompleteType = "address" | "okved" | "city" | "country";

export type SuggestionMap = {
  address: AddressSuggestion;
  city: CitySuggestion;
  okved: OkvedSuggestion;
  country: CountrySuggestion;
};

type ApiFunctions = {
  [K in DadataAutocompleteType]: (query: string) => Promise<SuggestionMap[K][]>;
};

const fetchScope: ApiFunctions = {
  address: getSuggestAddress,
  okved: getSuggestOkved,
  city: getSuggestCity,
  country: getSuggestCountry,
};

export const useSuggestions = <T extends DadataAutocompleteType>(type: T) => {
  const [suggestions, setSuggestions] = useState<SuggestionMap[T][]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const clearSuggestions = () => {
    setSuggestions([]);
  };

  const fetchSuggestions = useCallback(
    debounce(async (query: string) => {
      if (!query || query.length < 2) {
        setSuggestions([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const results = await fetchScope[type](query);
        setSuggestions(results);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300),
    []
  );

  return { suggestions, isLoading, clearSuggestions, fetchSuggestions };
};
