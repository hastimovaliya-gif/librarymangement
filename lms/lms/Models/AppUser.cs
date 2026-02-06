using System.ComponentModel.DataAnnotations;

namespace lms.Models
{
    public class AppUser
    {

        [Key]
        public int UserId { get; set; }

        [Required]
        public string FullName { get; set; }

        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        public string PasswordHash { get; set; }

        [Required]
        public string Role { get; set; }  // Admin / Librarian / User
    }
}
