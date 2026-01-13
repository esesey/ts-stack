import { useRef } from "react";
import { FieldErrors, FieldValues } from "react-hook-form";

/**
 * @description 
 * Хук для плавного проскрола экрана при ошибке сабмита формы до элемента, на котором возникла ошибка
 * Возвращает два коллбэка: для создания рефа на элемент и для вызова проскролла при ошибке сабмита
 * @returns registerErrorRef - принимает имя поля формы, возвращает реф на элемент, который относится к данному полю
 * @returns scrollToFirstError - ищет среди всех сохранённых рефов первое поле, в котором есть ошибка и скроллит до элемента с этим рефом
 * @example 
 import { useForm, FormProvider } from "react-hook-form";
 
 const FormComp: React.FC = () => {
 
  const { registerErrorRef, scrollToFirstError } = useScrollToError();
 
  const form = useForm({
    defaultValues: DEFAULT_FORM_VALUES,
  });

  const onSubmit = form.handleSubmit(
    (data) => {}, // onSuccess 
    scrollToFirstError // onError
  ); 

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit}>
        <CustomFormComponent name="age_option" ref={registerErrorRef("age_option")} />
        <CustomFormComponent name="gender_option" ref={registerErrorRef("gender_option")} />
      </form>
    </FormProvider>
    )
}
*/
export const useScrollToError = <T extends FieldValues>() => {
  const errorRefs = useRef<{ [key: string]: HTMLElement }>({});

  const registerErrorRef = (name: string) => (el: HTMLDivElement | null) => {
    if (el) {
      errorRefs.current[name] = el;
    }
  };

  const scrollToFirstError = (errors: FieldErrors<T>) => {
    if (!errors || Object.keys(errors).length === 0) return;

    const firstErrorName = Object.keys(errors)[0];
    const errorElement = errorRefs.current[firstErrorName];

    if (errorElement) {
      errorElement.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest",
      });

      const focusable = errorElement.querySelector(
        "input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])"
      ) as HTMLElement;

      if (focusable) {
        focusable.focus();
      }
    }
  };

  return { registerErrorRef, scrollToFirstError };
};
