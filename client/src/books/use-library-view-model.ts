import { useAddBookFormViewModel } from './use-add-book-form-view-model';
import { useBookListViewModel } from './use-book-list-view-model';

export function useLibraryViewModel() {
  const bookList = useBookListViewModel();
  const addBookForm = useAddBookFormViewModel({
    canSubmit: bookList.loadStatus !== 'loading',
    onCreated: bookList.appendBook,
  });

  return { addBookForm, bookList };
}
