using lms.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;


[Route("api/[controller]")]
public class BorrowController : ControllerBase
{
    private readonly IBorrowService _service;
    private readonly LibraryContext _context;

    public BorrowController(IBorrowService service, LibraryContext context)
    {
        _service = service;
        _context = context;
    }

    [HttpPost]
    //[Authorize]
    public async Task<IActionResult> BorrowBook([FromBody]BorrowDto dto)
    {
        try
        {
            return Ok(await _service.BorrowBookAsync(dto));
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPut("return/{id}")]
    public async Task<IActionResult> ReturnBook(int id)
    {
        try
        {
            return Ok(await _service.ReturnBookAsync(id));
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpGet("{id}")]
    //[Authorize]
    public async Task<IActionResult> GetBorrow(int id)
    {
        var isAdmin = User.IsInRole("Admin");
        var result = await _service.GetBorrowAsync(id, isAdmin);

        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpGet("book/{bookId}")]

    //[Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetByBook(int bookId)
    {
        return Ok(await _service.GetBorrowsByBookAsync(bookId));
    }


    //showing borrow book by email


    //[Authorize(Roles = "User,Admin")]
    [HttpGet("my")]
    public async Task<IActionResult> GetMyBorrows()
    {
        var email = User.FindFirst(ClaimTypes.Email)?.Value;
        if (email == null) return Unauthorized();

        var records = await _context.BorrowRecords
            .Include(br => br.Book)
            .Where(br => br.BorrowerEmail == email && br.ReturnDate == null)
            .Select(r => new BorrowDto
            {
                BorrowRecordId = r.BorrowRecordId,
                BookId = r.BookId,
                BookTitle = r.Book.Title,
                BorrowDate = r.BorrowDate,
                ReturnDate = r.ReturnDate
            })
            .ToListAsync();

        return Ok(records);
    }

    

}
