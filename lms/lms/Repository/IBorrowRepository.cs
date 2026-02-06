using lms.Models;
using Microsoft.EntityFrameworkCore;

public interface IBorrowRepository
{
    Task<BorrowRecord?> GetByIdAsync(int id);
    Task<List<BorrowRecord>> GetByBookIdAsync(int bookId);
    Task<Book?> GetBookAsync(int bookId);
    Task AddAsync(BorrowRecord record);
    Task SaveAsync();
}
