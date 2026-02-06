using Microsoft.AspNetCore.Mvc.ModelBinding;
using System.ComponentModel.DataAnnotations;

namespace lms.Models
{
    public class BorrowRecord
    {

        [Key]
        public int BorrowRecordId { get; set; } //PK
        [Required]
        public int BookId { get; set; } //FK
        
        public string? BorrowerName { get; set; }
        [Required(ErrorMessage = "Please enter Borrower Email Address")]
        [EmailAddress(ErrorMessage = "Please enter a Email Address")]
        public string? BorrowerEmail { get; set; }
        
        public string? Phone { get; set; }
        [BindNever]
        [DataType(DataType.DateTime)]
        public DateTime BorrowDate { get; set; } = DateTime.UtcNow;
        [DataType(DataType.DateTime)]
        public DateTime? ReturnDate { get; set; }
        // Navigation Properties
        [BindNever]
        public Book? Book { get; set; }
    }
}
