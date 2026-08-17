namespace HelpDeskAI.DTOs
{
    public class TicketResponseDto
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }

        public string Status { get; set; } = string.Empty;

        public int CreatedByUserId { get; set; }

        public string CreatedByName { get; set; } = string.Empty;

        public string CreatedByDepartment { get; set; } = string.Empty;
    }
}