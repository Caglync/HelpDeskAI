namespace HelpDeskAI.Models
{
    public class Ticket
    {
        public int Id { get; set; }

        public required string Title { get; set; }

        public required string Description { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public TicketStatus Status { get; set; } = TicketStatus.Open;
        
        public int CreatedByUserId { get; set; }

        public User CreatedByUser { get; set; } = null!;
    }
}