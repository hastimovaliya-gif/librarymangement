export interface Book {
    bookId: number|null;
    title: string;
    author: string;
    isbn: string;
    isAvailable: boolean;
    image: any;
    imageUrl?: string;
    totalCopies?: number;
    availableCopies?: number;

}
