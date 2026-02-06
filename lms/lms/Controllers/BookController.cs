using System;
using lms.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class BookController : ControllerBase
{
    private readonly IBookService _service;
    private readonly LibraryContext _context;

    public BookController(IBookService service, LibraryContext context  )
    {
        _service = service;
        _context = context;
    }

    [HttpGet]
    //[Authorize(Roles = "User,Admin")]
    public async Task<IActionResult> GetBooks()
    {
        var books = await _service.GetAllBooksAsync();
        return Ok(books);
    }

    [HttpGet("{id}")]
    //[Authorize(Roles = "User,Admin")]
    public async Task<IActionResult> GetBookById(int id)
    {
        var book = await _service.GetBookByIdAsync(id);
        if (book == null) return NotFound();
        return Ok(book);
    }

    //[HttpPost]
    ////[Authorize(Roles = "Admin")]
    //public async Task<IActionResult> AddBook([FromBody] BookDto dto)
    //{
    //    var added = await _service.AddBookAsync(dto);
    //    return Ok(added);
    //}

    [HttpPut]
    //[Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateBook( [FromForm] BookDto dto)
    {
        //if (id != dto.BookId) return BadRequest();
        var updated = await _service.UpdateBookAsync(dto);
        if (updated == null) return NotFound();
        return Ok(updated);
    }

    [HttpDelete("{id}")]
    //[Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteBook(int id)
    {
        var deleted = await _service.DeleteBookAsync(id);
        if (deleted == null) return NotFound();
        return Ok(deleted);
    }



    //add book


    [HttpPost("create")]
    public async Task<IActionResult> CreateBook([FromForm] BookDto dto)
    {
        string? imageUrl = null;

        if (dto.Image != null)
        {
            
            if (dto.Image.Length > 2 * 1024 * 1024)
            {
                return BadRequest("Image size must be less than 2MB.");
            }

            
            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png" };
            var extension = Path.GetExtension(dto.Image.FileName).ToLower();

            if (!allowedExtensions.Contains(extension))
            {
                return BadRequest("Only JPG and PNG images are allowed.");
            }

          
            var fileName = $"{Guid.NewGuid()}{extension}";
            var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images");

            if (!Directory.Exists(folderPath))
            {
                Directory.CreateDirectory(folderPath);
            }

            var filePath = Path.Combine(folderPath, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await dto.Image.CopyToAsync(stream);
            }

            imageUrl = $"/images/{fileName}";
        }

        var book = new Book
        {
            Title = dto.Title,
            Author = dto.Author,
            ISBN = dto.ISBN,
            PublishedDate = dto.PublishedDate,
            ImageUrl = imageUrl,
            AvailableCopies = dto.AvailableCopies,
            TotalCopies = dto.TotalCopies,
        };

        _context.Books.Add(book);
        await _context.SaveChangesAsync();

        return Ok(book);
    }

}
