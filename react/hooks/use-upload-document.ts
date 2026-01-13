import { uploadDocument } from "@/api/upload-document";
import { useState } from "react";
import { ErrorOption } from "react-hook-form";

interface IUseUploadDocument<T, A extends T, B extends T, C extends T> {
  fieldName: A;
  fieldIdName: B;
  fieldFileNameName: C;
  setValue: (name: A | B | C, value?: string | number | null) => void;
  setError: (name: A | B | `root.${string}`, error: ErrorOption) => void;
}

/**
@description хук для упрощения взаимодействия загрузки документа на сервер и формы, которая должна содержать информацию с сервера.
Форма содержит три поля, которые относятся к файлу: сам файл, его id и имя файла

@param fieldName - имя поля формы с самим файлом
@param fieldIdName - имя поля формы с id файла на сервере
@param fieldFileNameName - имя поля формы с именем файла
@param setValue - метод формы из react-hook-form
@param setError - метод формы из react-hook-form

@returns isLoading - boolean-флаг загрузки файла
@returns handleUpload - метод для загрузки файла
@returns handleDelete - метод для удаления файла

@example
const form = useForm({
  defaultValues: FORM_DEFAULT_VALUES,
});

const { setValue, setError } = form;

const {
  isLoading,
  handleUpload,
  handleDelete,
} = useUploadDocument({
  fieldName: "file.file_scan",
  fieldIdName: "file.file_id",
  fieldFileNameName: "file.name",
  setValue,
  setError,
});
*/
export const useUploadDocument = <T, A extends T, B extends T, C extends T>({
  fieldName,
  fieldIdName,
  fieldFileNameName,
  setValue,
  setError,
}: IUseUploadDocument<T, A, B, C>) => {
  const [isLoading, setIsLoading] = useState(false);
  const handleUpload = async (file: File) => {
    setIsLoading(true);
    try {
      const response = await uploadDocument(file);
      if (response?.data) {
        setValue(fieldIdName, response.data.id);
        setValue(fieldName, response.data.url);
        setValue(fieldFileNameName, response.data.original_name);
        setError(fieldName, {});
        setError(fieldIdName, {});
        return response.data.id;
      } else {
        setError(fieldName, {
          message: "Ошибка загрузки документа",
        });
        return null;
      }
    } catch (error) {
      setError(fieldName, {
        message: "Ошибка загрузки документа",
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  };
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      //TODO: Добавить логику удаления из удалённого хранилища
      setValue(fieldIdName, undefined);
      setValue(fieldName, null);
      setValue(fieldFileNameName, undefined);
    } catch (error) {
      setError(fieldName, {
        message: "Ошибка удаления документа",
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  };
  return { isLoading, handleUpload, handleDelete };
};
