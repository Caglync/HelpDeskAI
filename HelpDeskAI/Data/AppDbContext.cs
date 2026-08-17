using HelpDeskAI.Models;
using Microsoft.EntityFrameworkCore;

namespace HelpDeskAI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext (DbContextOptions<AppDbContext> options) : base(options) // veri tabanı bağlantı ayarlarını alır ve DbContext sınıfının yapıcı metoduna iletir.
        {
        }
        public DbSet<Ticket> Tickets { get; set; } 

        public DbSet<User> Users { get; set; } 
    }
       
    }



