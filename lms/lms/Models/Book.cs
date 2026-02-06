//using Microsoft.AspNetCore.Mvc.ModelBinding;
//using System.ComponentModel.DataAnnotations;

//namespace lms.Models
//{
//    public class Book
//    {
//        [BindNever]
//        public int BookId { get; set; }

//        public string? Title { get; set; }

//        public string? Author { get; set; }

//        [RegularExpression(@"^\d{3}-\d{10}$", ErrorMessage = "ISBN must be in the format XXX-XXXXXXXXXX.")]
//        public string? ISBN { get; set; }


//        [DataType(DataType.Date)]
//        [Display(Name = "Published Date")]
//        public DateTime PublishedDate { get; set; }


//        public string? ImageUrl { get; set; }
//        [BindNever]
//        [Display(Name = "Available")]
//        public bool IsAvailable { get; set; } = true;
//        // Navigation Property

//        [BindNever]
//        public ICollection<BorrowRecord>? BorrowRecords { get; set; }

//    }
//}

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace lms.Models
{
    public class Book
    {
        [Key]
        public int BookId { get; set; }

        public string? Title { get; set; }
        public string? Author { get; set; }

        [RegularExpression(@"^\d{3}-\d{10}$")]
        public string? ISBN { get; set; }

        public DateTime PublishedDate { get; set; }

        public string? ImageUrl { get; set; }

        
        public int TotalCopies { get; set; }

        public int AvailableCopies { get; set; }

        
        [NotMapped]
        public bool IsAvailable => AvailableCopies > 0;

        [NotMapped]

        public bool IsDelete = true;

        // Navigation
        public ICollection<BorrowRecord>? BorrowRecords { get; set; }
    }
}
