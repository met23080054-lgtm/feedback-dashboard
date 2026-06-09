# Skill: run

Start a local HTTP server so the HTML files are served over `http://` (required for
localStorage and fetch to behave correctly in all browsers).

## What to do

1. Check what runtimes are available by running these in order, stopping at the first success:
   - `python --version` or `python3 --version`
   - `node --version`
   - `php --version`

2. Start the server in the project root using the first available runtime:

   **Python 3**
   ```
   python -m http.server 5500
   ```

   **Python 2**
   ```
   python -m SimpleHTTPServer 5500
   ```

   **Node (no install needed via npx)**
   ```
   npx serve . -l 5500
   ```

   **PHP**
   ```
   php -S localhost:5500
   ```

3. Tell the user the server is running and give them the direct URLs:
   - Submit page: http://localhost:5500/submit.html
   - Admin page:  http://localhost:5500/admin.html

4. Run the server in the background so the terminal stays usable.
