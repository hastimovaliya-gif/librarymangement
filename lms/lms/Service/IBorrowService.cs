using lms.Models;

public interface IBorrowService
{
    Task<BorrowDto> BorrowBookAsync(BorrowDto dto);
    Task<BorrowDto> ReturnBookAsync(int id);
    Task<BorrowDto?> GetBorrowAsync(int borrowRecordId, bool isAdmin);
    Task<List<BorrowDto>> GetBorrowsByBookAsync(int bookId);
}
