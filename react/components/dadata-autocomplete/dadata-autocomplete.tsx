"use client";

import { cn } from "@/lib/utils";
import ChevronDown from "@svg/chevron-down.svg";
import IconError from "@svg/error-circle-outline24.svg";
import {
  ChangeEvent,
  ComponentProps,
  forwardRef,
  useState,
  useEffect,
  useRef,
  ReactNode,
} from "react";
import { STATUS_COLORS } from "@/lib/config/colors";
import {
  DadataAutocompleteType,
  useSuggestions,
} from "./hooks/use-suggestions";
import { OkvedSuggestion } from "@/api/dadata/okved";
import { AddressSuggestion } from "@/api/dadata/address";
import { CitySuggestion } from "@/api/dadata/city";
import { CountrySuggestion } from "@/api/dadata/country";
import { renderSuggestions } from "./utils/render-suggestions";

interface DadataAutocompleteProps
  extends Omit<ComponentProps<"input">, "value"> {
  containerClassName?: string;
  onSelectOption?: (value: string) => void;
  errorText?: string;
  status?: "default" | "error" | "success";
  value?: string;
  type?: DadataAutocompleteType;
  icon?: ReactNode;
}

const DadataAutocomplete = forwardRef<
  HTMLInputElement,
  DadataAutocompleteProps
>(
  (
    {
      className,
      containerClassName,
      value,
      onChange,
      onSelectOption,
      placeholder,
      errorText,
      status = "default",
      type = "address",
      icon,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [selectedValue, setSelectedValue] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);

    const { suggestions, isLoading, clearSuggestions, fetchSuggestions } =
      useSuggestions(type);

    useEffect(() => {
      if (value) {
        setSelectedValue(value);
        setInputValue(value);
      }
    }, [value]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInputValue(newValue);
      setSelectedValue("");
      setIsOpen(true);

      onChange?.(e);
      fetchSuggestions(newValue);
    };

    const handleSelectCountryOption = (suggestion: CountrySuggestion) => {
      const displayValue = suggestion.value;
      setInputValue(displayValue);
      setSelectedValue(displayValue);
      onSelectOption?.(displayValue);
      setIsOpen(false);
      clearSuggestions();
    };

    const handleSelectOkvedOption = (suggestion: OkvedSuggestion) => {
      const displayValue = `${suggestion.data.kod} - ${suggestion.data.name}`;
      setInputValue(displayValue);
      setSelectedValue(displayValue);
      onSelectOption?.(displayValue);
      setIsOpen(false);
      clearSuggestions();
    };

    const handleSelectAddressOption = (suggestion: AddressSuggestion) => {
      const displayValue = `${suggestion.value}`;
      setInputValue(displayValue);
      setSelectedValue(displayValue);
      onSelectOption?.(displayValue);
      setIsOpen(false);
      clearSuggestions();
    };

    const handleSelectCityOption = (suggestion: CitySuggestion) => {
      const displayValue = `${suggestion.value}`;
      setInputValue(displayValue);
      setSelectedValue(displayValue);
      onSelectOption?.(displayValue);
      setIsOpen(false);
      clearSuggestions();
    };

    const handleInputFocus = () => {
      if (inputValue && !selectedValue) {
        setIsOpen(true);
        fetchSuggestions(inputValue);
      }
    };

    const computedStatus = errorText ? "error" : status;

    const getBorderColor = () => {
      return STATUS_COLORS[computedStatus].border;
    };

    const suggestionsToDisplay = renderSuggestions(
      type,
      isLoading,
      inputValue,
      suggestions,
      handleSelectOkvedOption,
      handleSelectAddressOption,
      handleSelectCityOption,
      handleSelectCountryOption
    );

    return (
      <label className={cn("flex flex-col gap-1", containerClassName)}>
        <div
          ref={containerRef}
          className={cn(
            "relative flex w-full items-center justify-between gap-3 rounded-xl border-[.0938rem] bg-neutral-100 px-4 py-[1.0625rem] transition-all duration-200",
            getBorderColor()
          )}
        >
          <div className="flex w-full items-center gap-3">
            {icon && (
              <div className="max-h-6 min-h-6 min-w-6 max-w-6">{icon}</div>
            )}
            <input
              type="text"
              placeholder=" "
              className={cn(
                "peer h-['1.1875rem'] w-full bg-transparent font-inter text-[1rem] font-[400] leading-normal outline-none focus:outline-0",
                "focus:outline-none",
                "transition-all duration-200",
                "text-neutral-900",
                className
              )}
              ref={ref}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              value={inputValue}
              autoComplete="off"
              {...props}
            />

            {placeholder && (
              <p
                className={cn(
                  "absolute left-[1rem] text-[1rem] font-[400] leading-normal text-neutral-600",
                  "pointer-events-none transition-all duration-200 ease-out",
                  "peer-focus:-translate-y-[100%] peer-focus:text-[0.625rem]",
                  "peer-not-placeholder-shown:-translate-y-[100%] peer-not-placeholder-shown:text-[0.625rem]",
                  inputValue && "-translate-y-[100%] text-[0.625rem]",
                  icon && "left-[3.25rem]"
                )}
              >
                {placeholder}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {computedStatus === "error" && (
              <IconError className="w-fit text-[#FF3B30]" />
            )}
            <ChevronDown
              className={cn(
                "size-6 cursor-pointer text-neutral-900 transition-transform duration-200",
                isOpen && "rotate-180"
              )}
              width="1.5rem"
              height="1.5rem"
              onClick={() => {
                if (!isOpen && inputValue) {
                  fetchSuggestions(inputValue);
                }
                setIsOpen(!isOpen);
              }}
            />
          </div>

          {isOpen && (
            <div className="absolute left-0 top-[4.125rem] z-50 w-full rounded-xl border border-neutral-400 bg-neutral-100 shadow-lg">
              <ul className="max-h-[18.75rem] w-full overflow-y-auto">
                {suggestionsToDisplay}
              </ul>
            </div>
          )}
        </div>
        {errorText && (
          <p className="text-[.75rem] text-[#FF3B30]">{errorText}</p>
        )}
      </label>
    );
  }
);

DadataAutocomplete.displayName = "DadataAutocomplete";

export { DadataAutocomplete };
