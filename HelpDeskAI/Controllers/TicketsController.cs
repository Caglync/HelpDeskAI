using HelpDeskAI.Data;
using HelpDeskAI.DTOs;
using HelpDeskAI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace HelpDeskAI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class TicketsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TicketsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Tickets
        // Admin bütün ticketları görür.
        // User sadece kendi ticketlarını görür.
        [HttpGet]
        public async Task<IActionResult> GetAllTickets()
        {
            var userId = GetCurrentUserId();

            var query = _context.Tickets
                .Include(t => t.CreatedByUser)
                .AsNoTracking()
                .AsQueryable();

            if (!User.IsInRole("Admin"))
            {
                query = query.Where(t => t.CreatedByUserId == userId);
            }

            var ticketEntities = await query.ToListAsync();

            var tickets = ticketEntities
                .Select(MapToResponseDto)
                .ToList();

            return Ok(tickets);
        }

        // GET: api/Tickets/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetTicketById(int id)
        {
            var userId = GetCurrentUserId();

            var ticket = await _context.Tickets
                .Include(t => t.CreatedByUser)
                .AsNoTracking()
                .FirstOrDefaultAsync(t => t.Id == id);

            if (ticket == null)
            {
                return NotFound();
            }

            // Admin her ticketı görebilir.
            // User sadece kendi ticketını görebilir.
            if (!User.IsInRole("Admin") &&
                ticket.CreatedByUserId != userId)
            {
                return Forbid();
            }

            return Ok(MapToResponseDto(ticket));
        }

        // POST: api/Tickets
        // Login olan herkes ticket açabilir.
        [HttpPost]
        public async Task<IActionResult> CreateTicket(CreateTicketDto dto)
        {
            var userId = GetCurrentUserId();

            var user = await _context.Users.FindAsync(userId);

            if (user == null)
            {
                return Unauthorized();
            }

            var ticket = new Ticket
            {
                Title = dto.Title,
                Description = dto.Description,
                CreatedByUserId = userId,
                CreatedByUser = user,
                CreatedAt = DateTime.UtcNow,
                Status = TicketStatus.Open
            };

            _context.Tickets.Add(ticket);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetTicketById),
                new { id = ticket.Id },
                MapToResponseDto(ticket)
            );
        }

        // PUT: api/Tickets/5
        // Sadece Admin ticket içeriğini değiştirebilir.
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTicket(
            int id,
            UpdateTicketDto dto)
        {
            var ticket = await _context.Tickets
                .Include(t => t.CreatedByUser)
                .FirstOrDefaultAsync(t => t.Id == id);

            if (ticket == null)
            {
                return NotFound();
            }

            ticket.Title = dto.Title;
            ticket.Description = dto.Description;

            await _context.SaveChangesAsync();

            return Ok(MapToResponseDto(ticket));
        }

        // PATCH: api/Tickets/5/status
        // Sadece Admin durum değiştirebilir.
        [Authorize(Roles = "Admin")]
        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateTicketStatus(
            int id,
            UpdateTicketStatusDto dto)
        {
            var ticket = await _context.Tickets
                .Include(t => t.CreatedByUser)
                .FirstOrDefaultAsync(t => t.Id == id);

            if (ticket == null)
            {
                return NotFound();
            }

            ticket.Status = dto.Status;

            await _context.SaveChangesAsync();

            return Ok(MapToResponseDto(ticket));
        }

        // DELETE: api/Tickets/5
        // Sadece Admin silebilir.
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTicket(int id)
        {
            var ticket = await _context.Tickets.FindAsync(id);

            if (ticket == null)
            {
                return NotFound();
            }

            _context.Tickets.Remove(ticket);

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // JWT içerisindeki kullanıcı Id'sini alır.
        private int GetCurrentUserId()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);

            if (userIdClaim == null)
            {
                throw new UnauthorizedAccessException(
                    "Kullanıcı kimliği token içerisinde bulunamadı."
                );
            }

            return int.Parse(userIdClaim.Value);
        }

        // Ticket entity'sini güvenli API response'una dönüştürür.
        private static TicketResponseDto MapToResponseDto(Ticket ticket)
        {
            return new TicketResponseDto
            {
                Id = ticket.Id,
                Title = ticket.Title,
                Description = ticket.Description,
                CreatedAt = ticket.CreatedAt,
                Status = ticket.Status.ToString(),
                CreatedByUserId = ticket.CreatedByUserId,
                CreatedByName = ticket.CreatedByUser.Name,
                CreatedByDepartment = ticket.CreatedByUser.Department.ToString()
            };
        }
    }
}