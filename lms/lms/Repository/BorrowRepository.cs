using lms.Models;
using Microsoft.EntityFrameworkCore;

public class BorrowRepository : IBorrowRepository
{
    private readonly LibraryContext _context;

    public BorrowRepository(LibraryContext context)
    {
        _context = context;
    }

    public async Task<Book?> GetBookAsync(int bookId)
    {
        return await _context.Books.FindAsync(bookId);
    }

    public async Task<BorrowRecord?> GetByIdAsync(int id)
    {
        return await _context.BorrowRecords
            .Include(b => b.Book)
            .FirstOrDefaultAsync(b => b.BorrowRecordId == id);
    }

    public async Task<List<BorrowRecord>> GetByBookIdAsync(int bookId)
    {
        return await _context.BorrowRecords
            .Include(b => b.Book)
            .Where(b => b.BookId == bookId)
            .ToListAsync();
    }

    public async Task AddAsync(BorrowRecord record)
    {
        await _context.BorrowRecords.AddAsync(record);
    }

    public async Task SaveAsync()
    {
        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateException ex)
        {
            var msg = ex.InnerException?.Message ?? ex.Message;
            throw new Exception("DB ERROR: " + msg);
        }
    }
}
