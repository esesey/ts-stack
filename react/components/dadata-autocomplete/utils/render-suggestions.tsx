import { OkvedSuggestion } from "@/api/dadata/okved";
import { AddressSuggestion } from "@/api/dadata/address";
import { CitySuggestion } from "@/api/dadata/city";
import { CountrySuggestion } from "@/api/dadata/country";
import {
  DadataAutocompleteType,
  SuggestionMap,
} from "../hooks/use-suggestions";
import { Loader2Icon } from "lucide-react";

export const renderSuggestions = <T extends DadataAutocompleteType>(
  type: T,
  isLoading: boolean,
  inputValue: string,
  suggestions: SuggestionMap[T][],
  handleSelectOkvedOption: (suggestion: OkvedSuggestion) => void,
  handleSelectAddressOption: (suggestion: AddressSuggestion) => void,
  handleSelectCityOption: (suggestion: CitySuggestion) => void,
  handleSelectCountryOption: (suggestion: CountrySuggestion) => void
) => {
  if (isLoading)
    return (
      <li className="flex h-[8.75rem] items-center justify-center py-2 text-center text-neutral-600">
        <Loader2Icon className="size-8 animate-spin" />
      </li>
    );

  if (suggestions.length === 0) {
    if (inputValue && !isLoading)
      return (
        <li className="flex h-[8.75rem] items-center justify-center py-2 text-center text-neutral-600">
          Ничего не найдено
        </li>
      );
    if (type === "okved")
      return (
        <li className="flex h-[8.75rem] items-center justify-center py-2 text-center text-neutral-600">
          Начните вводить код или название ОКВЭД
        </li>
      );
    if (type === "address")
      return (
        <li className="flex h-[8.75rem] items-center justify-center py-2 text-center text-neutral-600">
          Начните вводить адрес
        </li>
      );
    if (type === "city")
      return (
        <li className="flex h-[8.75rem] items-center justify-center py-2 text-center text-neutral-600">
          Начните вводить город
        </li>
      );
    if (type === "country") {
      return (
        <li className="flex h-[8.75rem] items-center justify-center py-2 text-center text-neutral-600">
          Начните вводить название страны
        </li>
      );
    }
    return null;
  }

  if (type === "okved") {
    const okvedSuggestions = suggestions as OkvedSuggestion[];
    return okvedSuggestions.map((suggestion, index) => (
      <li
        onClick={() => handleSelectOkvedOption(suggestion)}
        className="cursor-pointer rounded-lg p-4 hover:bg-neutral-200"
        key={index}
      >
        <div className="flex flex-col gap-1">
          <span className="font-medium text-neutral-900">
            {suggestion.data.kod}
          </span>
          <span className="text-sm text-neutral-700">
            {suggestion.data.name}
          </span>
          {suggestion.data.razdel && (
            <span className="text-xs text-neutral-500">
              Раздел: {suggestion.data.razdel}
            </span>
          )}
        </div>
      </li>
    ));
  }

  if (type === "address") {
    const addressSuggestions = suggestions as AddressSuggestion[];
    return addressSuggestions.map((suggestion, index) => (
      <li
        onClick={() => handleSelectAddressOption(suggestion)}
        className="cursor-pointer rounded-lg px-4 py-2 hover:bg-neutral-200"
        key={index}
      >
        <div className="flex flex-col gap-1">
          <span className="font-medium text-neutral-900">
            {suggestion.value}
          </span>
        </div>
      </li>
    ));
  }

  if (type === "city") {
    const citySuggestions = suggestions as CitySuggestion[];
    return citySuggestions.map((suggestion, index) => (
      <li
        onClick={() => handleSelectCityOption(suggestion)}
        className="cursor-pointer rounded-lg px-4 py-2 hover:bg-neutral-200"
        key={index}
      >
        <div className="flex flex-col gap-1">
          <span className="font-medium text-neutral-900">
            {suggestion.value}
          </span>
        </div>
      </li>
    ));
  }

  if (type === "country") {
    const countrySuggestions = suggestions as CountrySuggestion[];
    return countrySuggestions.map((suggestion, index) => (
      <li
        onClick={() => handleSelectCountryOption(suggestion)}
        className="cursor-pointer rounded-lg px-4 py-2 hover:bg-neutral-200"
        key={index}
      >
        <div className="flex flex-col gap-1">
          <span className="font-medium text-neutral-900">
            {suggestion.value}
          </span>
          <span className="text-sm text-neutral-600">
            {suggestion.data.name}
          </span>
        </div>
      </li>
    ));
  }

  return null;
};
