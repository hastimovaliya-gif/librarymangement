using lms.Models;


public class AuthRepository : IAuthRepository
{
    private readonly LibraryContext _context;

    public AuthRepository(LibraryContext context)
    {
        _context = context;
    }

    public AppUser GetByEmail(string email)
    {
        return _context.Users.SingleOrDefault(u => u.Email == email);
    }

    public void AddUser(AppUser user)
    {
        _context.Users.Add(user);
    }

    public void Save()
    {
        _context.SaveChanges();
    }
}
