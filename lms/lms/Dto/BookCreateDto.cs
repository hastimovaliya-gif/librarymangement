

using Microsoft.AspNetCore.Http;

namespace lms.Models
{
    public class BookDto
    {
        public int BookId { get; set; }

        public string? Title { get; set; }
        public string? Author { get; set; }
        public string? ISBN { get; set; }

        // For upload
        public IFormFile? Image { get; set; }

        // For read
        public string? ImageUrl { get; set; }

        public DateTime PublishedDate { get; set; }

        // Inventory
        public int TotalCopies { get; set; }
        public int AvailableCopies { get; set; }

        // Derived
        public bool IsAvailable => AvailableCopies > 0;

        public bool IsDeleted = true;
    }
}


