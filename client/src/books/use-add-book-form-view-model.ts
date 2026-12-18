import { useState } from "react";
import { createBook, type Book } from "./books-api";

type Options = {
  canSubmit: boolean;
  onCreated: (book: Book) => void;
};

export function useAddBookFormViewModel({ canSubmit, onCreated }: Options) {
  const [title, setTitle] = useState("");
  const [titleError, setTitleError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function changeTitle(value: string) {
    setTitle(value);
    setTitleError("");
    setSubmitError("");
  }

  async function submit() {
    if (isSubmitting || !canSubmit) return;

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setTitleError("Введите название книги.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const book = await createBook(trimmedTitle);
      onCreated(book);
      setTitle("");
    } catch {
      setSubmitError("Не удалось добавить книгу. Попробуйте ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    title,
    titleError,
    submitError,
    isSubmitting,
    canSubmit: canSubmit && !isSubmitting,
    changeTitle,
    submit,
  };
}

export type AddBookFormViewModel = ReturnType<typeof useAddBookFormViewModel>;
