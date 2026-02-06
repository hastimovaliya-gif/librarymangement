using lms.Models;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;

namespace lms.Controllers
{
    [ApiController]
    [Route("/api/test")]
    public class test : ControllerBase
    {
        
        [HttpGet]
        public IActionResult getdata([FromQuery]int count=1000)
        {
            var stopwatch = Stopwatch.StartNew();

            var books = new List<testing>();
            for (int i = 1; i <= count; i++)
            {
                books.Add(new testing
                {
                    id = i,
                    title = $"Book {i}"
                });
            }

            stopwatch.Stop();

            Console.WriteLine($"Backend execution time: {stopwatch.ElapsedMilliseconds} ms");

            return Ok(new
            {
                ExecutionTimeMs = stopwatch.ElapsedMilliseconds,
                TotalRecords = books.Count,
                Data = books
            });
        }
    }
}
