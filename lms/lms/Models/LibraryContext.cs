using lms.Models;
using Microsoft.EntityFrameworkCore;

public class LibraryContext : DbContext
{
    public LibraryContext(DbContextOptions<LibraryContext> options)
        : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Book>().HasData(
            new Book
            {
                BookId = 1,
                Title = "The Pragmatic Programmer",
                Author = "Andrew Hunt and David Thomas",
                ISBN = "978-0201616224",
                PublishedDate = new DateTime(2021, 10, 30),
                TotalCopies = 5,
                AvailableCopies = 5
            },
            new Book
            {
                BookId = 2,
                Title = "Design Pattern using C#",
                Author = "Robert C. Martin",
                ISBN = "978-0132350884",
                PublishedDate = new DateTime(2023, 8, 1),
                TotalCopies = 3,
                AvailableCopies = 3
            },
            new Book
            {
                BookId = 3,
                Title = "Mastering ASP.NET Core",
                Author = "Pranaya Kumar Rout",
                ISBN = "978-0451616235",
                PublishedDate = new DateTime(2022, 11, 22),
                TotalCopies = 4,
                AvailableCopies = 4
            },
            new Book
            {
                BookId = 4,
                Title = "SQL Server with DBA",
                Author = "Rakesh Kumat",
                ISBN = "978-4562350123",
                PublishedDate = new DateTime(2020, 8, 15),
                TotalCopies = 2,
                AvailableCopies = 2
            }
        );
    }
   
    public DbSet<Book> Books { get; set; }
    public DbSet<AppUser> Users { get; set; }
    public DbSet<BorrowRecord> BorrowRecords { get; set; }

    public DbSet<testing> tests { get; set; }
}
