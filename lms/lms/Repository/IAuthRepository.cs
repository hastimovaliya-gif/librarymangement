using lms.Models;

public interface IAuthRepository
{
    AppUser GetByEmail(string email);
    void AddUser(AppUser user);
    void Save();
}
