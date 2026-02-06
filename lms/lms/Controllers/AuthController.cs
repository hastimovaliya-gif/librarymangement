using lms.Dtos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _service;

    public AuthController(IAuthService service)
    {
        _service = service;
    }

    [HttpPost("register")]
    [AllowAnonymous]
    public IActionResult Register(RegisterDto dto)
    {
        try
        {
            _service.Register(dto);
            return Ok(new { message = "User registered successfully" });
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPost("login")]
    [AllowAnonymous]
    public IActionResult Login(LoginDto dto)
    {
        try
        {
            var token = _service.Login(dto);
            return Ok(new { token });
        }
        catch (Exception ex)
        {
            return Unauthorized(ex.Message);
        }
    }

    [HttpGet("admin-only")]
    [Authorize(Roles = "Admin")]
    public IActionResult Admin()
    {
        return Ok("Welcome Admin");
    }

    [HttpGet("user-only")]
    [Authorize(Roles = "User")]
    public IActionResult User()
    {
        return Ok("Welcome User");
    }
}
