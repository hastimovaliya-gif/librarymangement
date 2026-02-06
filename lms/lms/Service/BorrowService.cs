using lms.Models;

public class BorrowService : IBorrowService
{
    private readonly IBorrowRepository _repo;

    public BorrowService(IBorrowRepository repo)
    {
        _repo = repo;
    }

    
    public async Task<BorrowDto> BorrowBookAsync(BorrowDto dto)
    {
        var book = await _repo.GetBookAsync(dto.BookId);
        if (book == null)
            throw new Exception($"Book not found with id {dto.BookId}");

      
        if (book.AvailableCopies <= 0)
            throw new Exception("Book is not available");

        var record = new BorrowRecord
        {
            BookId = dto.BookId,
            Book = book,
            BorrowerName = dto.BorrowerName,
            BorrowerEmail = dto.BorrowerEmail,
            Phone = dto.Phone,
            BorrowDate = DateTime.UtcNow
        };

        // DECREASE AVAILABLE COPIES
        book.AvailableCopies--;

        await _repo.AddAsync(record);
        await _repo.SaveAsync();

        return MapToDto(record);
    }

    // ---------------- RETURN ----------------
    public async Task<BorrowDto> ReturnBookAsync(int borrowRecordId)
    {
        var record = await _repo.GetByIdAsync(borrowRecordId);
        if (record == null)
            throw new Exception("Borrow record not found");

        if (record.ReturnDate != null)
            throw new Exception("Book already returned");

        record.ReturnDate = DateTime.UtcNow;

        // ✅ INCREASE AVAILABLE COPIES
        record.Book.AvailableCopies++;

        await _repo.SaveAsync();

        return MapToDto(record);
    }

    // ---------------- GET BY ID ----------------
    public async Task<BorrowDto?> GetBorrowAsync(int id, bool isAdmin)
    {
        var record = await _repo.GetByIdAsync(id);
        if (record == null) return null;

        return MapToDto(record);
    }

    // ---------------- GET BY BOOK ----------------
    public async Task<List<BorrowDto>> GetBorrowsByBookAsync(int bookId)
    {
        var records = await _repo.GetByBookIdAsync(bookId);
        return records.Select(MapToDto).ToList();
    }

  
    private static BorrowDto MapToDto(BorrowRecord r)
    {
        return new BorrowDto
        {
            BorrowRecordId = r.BorrowRecordId,
            BookId = r.BookId,
            BookTitle = r.Book.Title,
            BorrowerName = r.BorrowerName,
            BorrowerEmail = r.BorrowerEmail,
            Phone = r.Phone,
            BorrowDate = r.BorrowDate,
            ReturnDate = r.ReturnDate
        };
    }
}
