using System;
using System.ComponentModel.DataAnnotations;

namespace lms.Models
{
    public class BorrowDto
    {
        // For POST/PUT
        public int BorrowRecordId { get; set; }

        [Required(ErrorMessage = "BookId is required")]
        public int BookId { get; set; }

        public string BorrowerName { get; set; }

      
        [EmailAddress(ErrorMessage = "Invalid Email Address")]
        public string BorrowerEmail { get; set; }

        public string Phone { get; set; }

        // Response fields
        public string BookTitle { get; set; }
        public DateTime BorrowDate { get; set; }
        public DateTime? ReturnDate { get; set; }
    }
}
