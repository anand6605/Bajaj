# SRM Full Stack Engineering Challenge

A complete full-stack REST API with React frontend for analyzing hierarchical node structures, detecting cycles, and building tree hierarchies.

## Features

- ✅ **Input Validation**: Robust validation for node format (X->Y with uppercase letters only)
- ✅ **Duplicate Detection**: Identifies and tracks duplicate edges
- ✅ **Tree Construction**: Builds hierarchical tree structures from valid edges
- ✅ **Cycle Detection**: Uses DFS algorithm to detect cycles in graphs
- ✅ **Depth Calculation**: Calculates the depth of each tree (longest path)
- ✅ **Professional UI**: Responsive React frontend with real-time response visualization
- ✅ **CORS Enabled**: API supports cross-origin requests
- ✅ **Performance**: Optimized algorithms handle 50+ nodes under 3 seconds

## Tech Stack

**Backend:**
- Node.js
- Express.js
- CORS middleware
- RESTful API architecture

**Frontend:**
- React 18
- Vite (build tool)
- Axios (HTTP client)
- Responsive CSS3

## Project Structure

```
.
├── backend/
│   ├── package.json
│   ├── server.js              # Server entry point
│   ├── app.js                 # Express app setup
│   ├── bfhlRoute.js           # POST /bfhl endpoint
│   ├── validation.js          # Input validation logic
│   ├── treeBuilder.js         # Tree construction algorithm
│   └── cycleDetector.js       # Cycle detection algorithm
├── frontend/
│   ├── package.json
│   ├── vite.config.js         # Vite configuration
│   ├── index.html             # HTML entry point
│   ├── src/
│   │   ├── main.jsx           # React entry point
│   │   ├── App.jsx            # Main component
│   │   ├── api.js             # API communication
│   │   ├── components/
│   │   │   ├── InputForm.jsx  # Input component
│   │   │   └── ResponseDisplay.jsx # Results component
│   │   ├── styles/
│   │   │   ├── index.css      # Global styles
│   │   │   ├── App.css        # App styles
│   │   │   ├── InputForm.css  # Form styles
│   │   │   └── ResponseDisplay.css # Response styles
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Local Development

**1. Clone or Extract the Project**

```bash
cd "c:\Users\anand\OneDrive\Desktop\Bajaj Challange"
```

**2. Install Dependencies**

```bash
# Install root dependencies
npm install

# Install backend and frontend dependencies
npm run install-all
```

**3. Start Development Servers**

```bash
# Start both backend and frontend (requires concurrently)
npm run dev
```

Or manually start in separate terminals:

```bash
# Terminal 1: Backend
cd backend
npm install
npm start

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

**4. Access the Application**

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health check: GET http://localhost:5000

## API Documentation

### Endpoint: POST /bfhl

**Request:**
```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

**Response:**
```json
{
  "user_id": "johndoe_17091999",
  "email_id": "john.doe@college.edu",
  "college_roll_number": "21CS1001",
  "hierarchies": [
    {
      "root": "A",
      "tree": {
        "A": {
          "B": { "D": {} },
          "C": { }
        }
      },
      "depth": 3
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

## Input Validation Rules

### Valid Node Format: X->Y
- X and Y must be **single uppercase letters** (A-Z)
- Must use `->` separator
- No self-loops (A->A is invalid)
- Examples: A->B, Z->M, P->Q

### Invalid Entries (Automatically Categorized)
- `"hello"` - Not node format
- `"1->2"` - Not uppercase letters
- `"AB->C"` - Multi-character nodes
- `"A-B"` - Wrong separator (must be ->)
- `"A->"` - Missing child
- `"A->A"` - Self-loop
- `" A->B "` - Whitespace (auto-trimmed first)

### Duplicate Edges
- First occurrence: Used for tree construction
- Subsequent occurrences: Tracked in `duplicate_edges` array

## Algorithm Details

### 1. Input Processing
- Trims whitespace from all entries
- Validates format using regex
- Tracks invalid entries and duplicates

### 2. Graph Construction
- Builds adjacency list from valid edges
- Handles multi-parent nodes (first parent wins)

### 3. Root Finding
- Node that never appears as a child = root
- If no roots (pure cycle): uses lexicographically smallest node

### 4. Tree Building
- DFS traversal from each root
- Builds nested JSON structure
- Connected components are independent trees

### 5. Cycle Detection
- DFS with recursion stack
- Checked per connected component
- Returns has_cycle: true for cyclic groups

### 6. Depth Calculation
- Counts nodes in longest path
- Example: A->B->C = depth 3 (not 2)

## Complete Example

**Input:**
```json
{
  "data": [
    "A->B", "A->C", "B->D", "C->E", "E->F",
    "X->Y", "Y->Z", "Z->X",
    "P->Q", "Q->R",
    "G->H", "G->H", "G->I",
    "hello", "1->2", "A->"
  ]
}
```

**Output:**
```json
{
  "user_id": "johndoe_17091999",
  "email_id": "john.doe@college.edu",
  "college_roll_number": "21CS1001",
  "hierarchies": [
    {
      "root": "A",
      "tree": {
        "A": {
          "B": { "D": {} },
          "C": { "E": { "F": {} } }
        }
      },
      "depth": 4
    },
    {
      "root": "X",
      "tree": {},
      "has_cycle": true
    },
    {
      "root": "P",
      "tree": {
        "P": {
          "Q": { "R": {} }
        }
      },
      "depth": 3
    },
    {
      "root": "G",
      "tree": {
        "G": {
          "H": {},
          "I": {}
        }
      },
      "depth": 2
    }
  ],
  "invalid_entries": ["hello", "1->2", "A->"],
  "duplicate_edges": ["G->H"],
  "summary": {
    "total_trees": 3,
    "total_cycles": 1,
    "largest_tree_root": "A"
  }
}
```

## Frontend Features

- 📝 **Multiple Input Formats**: Comma-separated, newline-separated, or JSON array
- 🔄 **Real-time Response Visualization**: Tree display with expandable nodes
- 📊 **Summary Dashboard**: Quick overview of analysis results
- ⚠️ **Error Highlighting**: Clear categorization of invalid/duplicate entries
- 📋 **Copy to Clipboard**: Easily share results
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- ⚡ **Sample Data**: Pre-loaded example for quick testing
- 🎨 **Professional UI**: Modern gradient design with smooth animations

## Performance Considerations

- **Algorithm Complexity**: O(V + E) for graph traversal
- **Handles**: 50+ nodes efficiently (under 3 seconds)
- **Optimizations**:
  - Single-pass validation
  - Efficient cycle detection with DFS
  - Minimal graph copying

## Deployment

### Backend Deployment (Render, Heroku, Railway)

1. Push to GitHub
2. Connect repository to hosting platform
3. Set environment variables:
   - `PORT`: 5000 (or your platform's PORT)
4. Deploy from main branch

### Frontend Deployment (Vercel, Netlify)

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `dist` folder
3. Set environment variable:
   - `VITE_API_URL`: Your backend API URL

### Full Stack Deployment

For single-domain deployment, serve frontend from backend:
```bash
# In backend, copy frontend/dist to public/ folder
# Express serves static files from public/
```

## Testing

### Test with Sample Data

Use the sample data button in the UI, or make a curl request:

```bash
curl -X POST http://localhost:5000/bfhl \
  -H "Content-Type: application/json" \
  -d '{
    "data": [
      "A->B", "A->C", "B->D", "C->E", "E->F",
      "X->Y", "Y->Z", "Z->X",
      "P->Q", "Q->R",
      "G->H", "G->H", "G->I",
      "hello", "1->2", "A->"
    ]
  }'
```

### Edge Cases Tested

✅ Empty arrays
✅ Single node (self-loop rejected)
✅ Pure cycles (no valid root)
✅ Multi-parent nodes
✅ Whitespace handling
✅ Mixed valid/invalid entries
✅ Large datasets (50+ nodes)

## Configuration

### Environment Variables

Create `.env` files if needed:

**Backend (.env):**
```
PORT=5000
NODE_ENV=development
```

**Frontend (.env):**
```
VITE_API_URL=http://localhost:5000
```

## Security & Best Practices

✅ Input validation on both client and server
✅ CORS properly configured
✅ No hardcoded responses
✅ Proper error handling
✅ Sanitized user inputs
✅ RESTful API design

## Troubleshooting

**Port already in use:**
```bash
# Change port in backend/server.js or via environment variable
PORT=3001 npm start
```

**CORS errors:**
- Ensure backend has CORS middleware enabled
- Check API URL in frontend environment

**Frontend can't reach backend:**
- Verify backend is running on correct port
- Check VITE_API_URL environment variable
- Ensure ports aren't blocked by firewall

## Contributing

This is a challenge submission. All code is original and follows best practices for:
- Clean code and maintainability
- Performance optimization
- Error handling
- User experience

## Author

Built for SRM Full Stack Engineering Challenge

## License

This project is provided as-is for the challenge submission.

---

**Ready to deploy?** Update identity fields (user_id, email_id, college_roll_number) and deploy both backend and frontend to your chosen hosting platforms!
#   B a j a j  
 #   B a j a j  
 