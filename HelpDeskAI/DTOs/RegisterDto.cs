using HelpDeskAI.Models;
using System.ComponentModel.DataAnnotations;

namespace HelpDeskAI.DTOs
{
    public class RegisterDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MinLength(6)]
        public string Password { get; set; } = string.Empty;

        [Required]
        public Department Department { get; set; }
    }
}