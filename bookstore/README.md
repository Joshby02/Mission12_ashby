# IS 413 – Bookstore App (Mission #11)

## Project Structure
```
bookstore/
├── backend/          ← ASP.NET Core 10 Web API
└── frontend/         ← React + Vite + TypeScript
```

---

## Setup Instructions

### 1. Place the Database
Copy your downloaded `Bookstore.sqlite` file into the `backend/` folder:
```
bookstore/backend/Bookstore.sqlite
```

### 2. Run the Backend
```bash
cd backend
dotnet run
```
The API will start at `http://localhost:5000`.

Test it in your browser: `http://localhost:5000/api/books?page=1&pageSize=5`

### 3. Run the Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
The app will open at `http://localhost:5173`.

---

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/books` | Get paginated, sorted books |

### Query Parameters
| Param | Default | Options |
|-------|---------|---------|
| `page` | `1` | any integer |
| `pageSize` | `5` | 5, 10, 25, 50 |
| `sortBy` | `title` | `title`, `author`, `price` |
| `sortDir` | `asc` | `asc`, `desc` |

**Example:** `GET /api/books?page=2&pageSize=10&sortBy=title&sortDir=desc`

---

## Features
- ✅ Lists all books from the SQLite database
- ✅ Pagination (default 5 per page)
- ✅ User can change results per page (5, 10, 25, 50)
- ✅ Sort by title ascending/descending (toggle button)
- ✅ Bootstrap styling with striped/hover table
- ✅ Loading spinner and error handling
- ✅ Prettier configured for code formatting

## Prettier (Code Formatting)
```bash
cd frontend
npm run format    # formats all .ts/.tsx/.css files
```

---

## Notes
- The `Book` model maps to the `Books` table in the SQLite database.
- CORS is configured to allow `http://localhost:5173` (Vite dev server).
- If your database uses different column names, update `Models/Book.cs` to match.
