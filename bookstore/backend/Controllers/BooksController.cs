using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly BookstoreContext _context;

    public BooksController(BookstoreContext context)
    {
        _context = context;
    }

    // GET: api/books/categories
    [HttpGet("categories")]
    public async Task<IActionResult> GetCategories()
    {
        var categories = await _context.Books
            .Select(b => b.Category)
            .Distinct()
            .OrderBy(c => c)
            .ToListAsync();

        return Ok(categories);
    }

    // GET: api/books?page=1&pageSize=5&sortBy=title&sortDir=asc&category=Fiction
    [HttpGet]
    public async Task<IActionResult> GetBooks(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 5,
        [FromQuery] string sortBy = "title",
        [FromQuery] string sortDir = "asc",
        [FromQuery] string? category = null)
    {
        var query = _context.Books.AsQueryable();

        // Category filter
        if (!string.IsNullOrWhiteSpace(category) && category != "All")
            query = query.Where(b => b.Category == category);

        // Sorting
        query = (sortBy.ToLower(), sortDir.ToLower()) switch
        {
            ("title", "asc")   => query.OrderBy(b => b.Title),
            ("title", "desc")  => query.OrderByDescending(b => b.Title),
            ("author", "asc")  => query.OrderBy(b => b.Author),
            ("author", "desc") => query.OrderByDescending(b => b.Author),
            ("price", "asc")   => query.OrderBy(b => b.Price),
            ("price", "desc")  => query.OrderByDescending(b => b.Price),
            _                  => query.OrderBy(b => b.Title)
        };

        var totalCount = await query.CountAsync();
        var totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);

        var books = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return Ok(new
        {
            books,
            totalCount,
            totalPages,
            currentPage = page,
            pageSize
        });
    }
}
