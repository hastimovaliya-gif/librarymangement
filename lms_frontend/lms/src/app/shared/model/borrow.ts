export interface Borrow {
  borrowRecordId?: number;
  bookId?: number|null;
  bookTitle?: string;
  borrowerName?: string;
  borrowerEmail?: string | null;

  phone?: string;
  borrowDate?: string;
  returnDate?: string | null;
}
