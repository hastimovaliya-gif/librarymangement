using lms.Models;

public interface IBookService
{
    Task<List<BookDto>> GetAllBooksAsync();
    Task<BookDto> GetBookByIdAsync(int id);
    Task<BookDto> AddBookAsync(BookDto dto);
    Task<BookDto> UpdateBookAsync(BookDto dto);
    Task<BookDto> DeleteBookAsync(int id);
}
