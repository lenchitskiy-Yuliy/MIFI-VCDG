const segmenter = new Intl.Segmenter('ru', { granularity: 'grapheme' });

export class VMSearch {
  constructor(
    readonly draft = '',
    readonly query = '',
    readonly error = '',
  ) {}

  edit(draft: string) {
    return new VMSearch(draft, this.query, this.error);
  }

  submit() {
    const value = this.draft.trim();
    if (!value) return new VMSearch(this.draft, this.query, 'Введите название товара');
    if (Array.from(segmenter.segment(value)).length < 2) {
      return new VMSearch(this.draft, this.query, 'Введите минимум 2 символа');
    }
    return new VMSearch(this.draft, value.toLowerCase());
  }

  reset() {
    return new VMSearch();
  }
}
