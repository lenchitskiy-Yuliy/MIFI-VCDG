import type { AddBookFormViewModel } from "./use-add-book-form-view-model";

type AddBookFormProps = {
  vm: AddBookFormViewModel;
};

export function AddBookForm({ vm }: AddBookFormProps) {
  const { title, titleError, submitError, isSubmitting } = vm;

  return (
    <section className="panel add-book" aria-labelledby="add-book-heading">
      <h2 id="add-book-heading">Новая книга</h2>
      <form
        noValidate
        aria-busy={isSubmitting}
        onSubmit={(event) => {
          event.preventDefault();
          vm.submit();
        }}
      >
        <label htmlFor="book-title">Название книги</label>
        <input
          id="book-title"
          type="text"
          required
          placeholder="Например, Мастер и Маргарита"
          value={title}
          disabled={isSubmitting}
          aria-invalid={Boolean(titleError)}
          aria-describedby={titleError ? "book-title-error" : undefined}
          onChange={(event) => vm.changeTitle(event.target.value)}
        />
        {titleError && (
          <p className="error" id="book-title-error" role="alert">
            {titleError}
          </p>
        )}
        {submitError && (
          <p className="error" role="alert">
            {submitError}
          </p>
        )}
        <button className="button button--primary" disabled={!vm.canSubmit}>
          {isSubmitting
            ? "Добавляем…"
            : submitError
              ? "Повторить отправку"
              : "Добавить книгу"}
        </button>
      </form>
    </section>
  );
}
