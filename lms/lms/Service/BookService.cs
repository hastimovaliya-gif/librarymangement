//using lms.Models;

//public class BookService : IBookService
//{
//    private readonly IBookRepository _repo;

//    public BookService(IBookRepository repo)
//    {
//        _repo = repo;
//    }

//    public async Task<List<BookDto>> GetAllBooksAsync()
//    {
//        var books = await _repo.GetAllAsync();
//        return books.Select(b => new BookDto
//        {
//            BookId = b.BookId,
//            Title = b.Title,
//            Author = b.Author,
//            ISBN = b.ISBN,
//            PublishedDate = b.PublishedDate,
//            IsAvailable = b.IsAvailable,
//            imurl = b.ImageUrl
//        }).ToList();
//    }

//    public async Task<BookDto> GetBookByIdAsync(int id)
//    {
//        var book = await _repo.GetByIdAsync(id);
//        if (book == null) return null;

//        return new BookDto
//        {
//            BookId = book.BookId,
//            Title = book.Title,
//            Author = book.Author,
//            ISBN = book.ISBN,
//            PublishedDate = book.PublishedDate,
//            IsAvailable = book.IsAvailable,
//            imurl = book.ImageUrl
//        };
//    }

//    public async Task<BookDto> AddBookAsync(BookDto dto)
//    {
//        var book = new Book
//        {
//            Title = dto.Title,
//            Author = dto.Author,
//            ISBN = dto.ISBN,
//            PublishedDate = dto.PublishedDate,
//            IsAvailable = true

//        };

//        var addedBook = await _repo.AddAsync(book);
//        dto.BookId = addedBook.BookId;
//        return dto;
//    }

//    public async Task<BookDto> UpdateBookAsync(BookDto dto)
//    {
//        var book = await _repo.GetByIdAsync(dto.BookId);
//        if (book == null) return null;

//        book.Title = dto.Title;
//        book.Author = dto.Author;
//        book.ISBN = dto.ISBN;
//        book.PublishedDate = dto.PublishedDate;
//        book.IsAvailable = dto.IsAvailable;

//        await _repo.UpdateAsync(book);
//        return dto;
//    }

//    public async Task<BookDto> DeleteBookAsync(int id)
//    {
//        var deletedBook = await _repo.DeleteAsync(id);
//        if (deletedBook == null) return null;

//        return new BookDto
//        {
//            BookId = deletedBook.BookId,
//            Title = deletedBook.Title,
//            Author = deletedBook.Author,
//            ISBN = deletedBook.ISBN,
//            PublishedDate = deletedBook.PublishedDate,
//            IsAvailable = deletedBook.IsAvailable
//        };
//    }
//}








using lms.Models;
using System.Runtime.CompilerServices;

public class BookService : IBookService
{
    private readonly IBookRepository _repo;

    public BookService(IBookRepository repo)
    {
        _repo = repo;
    }

    // ---------------- GET ALL ----------------
    public async Task<List<BookDto>> GetAllBooksAsync()
    {
        var books = await _repo.GetAllAsync();

        return books.Select(b => new BookDto
        {
            BookId = b.BookId,
            Title = b.Title,
            Author = b.Author,
            ISBN = b.ISBN,
            PublishedDate = b.PublishedDate,
            ImageUrl = b.ImageUrl,
            TotalCopies = b.TotalCopies,
            AvailableCopies = b.AvailableCopies,
            IsDeleted = b.IsDelete,
        }).ToList();
    }

    // ---------------- GET BY ID ----------------
    public async Task<BookDto?> GetBookByIdAsync(int id)
    {
        var book = await _repo.GetByIdAsync(id);
        if (book == null) return null;

        return new BookDto
        {
            BookId = book.BookId,
            Title = book.Title,
            Author = book.Author,
            ISBN = book.ISBN,
            PublishedDate = book.PublishedDate,
            ImageUrl = book.ImageUrl,
            TotalCopies = book.TotalCopies,
            AvailableCopies = book.AvailableCopies
        };
    }

    // ---------------- ADD BOOK ----------------
    public async Task<BookDto> AddBookAsync(BookDto dto)
    {
        var book = new Book
        {
            Title = dto.Title,
            Author = dto.Author,
            ISBN = dto.ISBN,
            PublishedDate = dto.PublishedDate,
            ImageUrl = dto.ImageUrl,
            TotalCopies = dto.TotalCopies,
            AvailableCopies = dto.TotalCopies
        };

        var addedBook = await _repo.AddAsync(book);

        return new BookDto
        {
            BookId = addedBook.BookId,
            Title = addedBook.Title,
            Author = addedBook.Author,
            ISBN = addedBook.ISBN,
            PublishedDate = addedBook.PublishedDate,
            ImageUrl = addedBook.ImageUrl,
            TotalCopies = addedBook.TotalCopies,
            AvailableCopies = addedBook.AvailableCopies
        };
    }

    // ---------------- UPDATE BOOK ----------------
    public async Task<BookDto?> UpdateBookAsync(BookDto dto)
    {
        var book = await _repo.GetByIdAsync(dto.BookId);
        if (book == null) return null;

        book.Title = dto.Title;
        book.Author = dto.Author;
        book.ISBN = dto.ISBN;
        book.PublishedDate = dto.PublishedDate;
       
     
        book.TotalCopies = dto.TotalCopies;
        book.AvailableCopies= dto.AvailableCopies;
        

        if(dto.Image != null )
        {
            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.Image.FileName)}";
            var upload_path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
            if (!Directory.Exists(upload_path)) Directory.CreateDirectory(upload_path);

            var filePath = Path.Combine(upload_path, fileName);

            using(var stream= new FileStream(filePath , FileMode.Create))
            {
                await dto.Image.CopyToAsync(stream);
            }

            book.ImageUrl = $"/images/{fileName}";
           
        }
        await _repo.UpdateAsync(book);

        return new BookDto
        {
            BookId = book.BookId,
            Title = book.Title,
            Author = book.Author,
            ISBN = book.ISBN,
            PublishedDate = book.PublishedDate,
            ImageUrl = book.ImageUrl,
            TotalCopies = book.TotalCopies,
            AvailableCopies = book.AvailableCopies
        };
    }

    // ---------------- DELETE BOOK ----------------
    public async Task<BookDto?> DeleteBookAsync(int id)
    {
        var deletedBook = await _repo.DeleteAsync(id);
        if (deletedBook == null) return null;

        //if(deletedBook.TotalCopies != deletedBook.AvailableCopies)
        //{
        //    throw new InvalidOperationException(
        //               "Book is currently borrowed and cannot be deleted"
        //           );
        //}
        return new BookDto
        {
            BookId = deletedBook.BookId,
            Title = deletedBook.Title,
            Author = deletedBook.Author,
            ISBN = deletedBook.ISBN,
            PublishedDate = deletedBook.PublishedDate,
            ImageUrl = deletedBook.ImageUrl,
            TotalCopies = deletedBook.TotalCopies,
            AvailableCopies = deletedBook.AvailableCopies,
            
        };
    }
}
