export interface Flashcard {
  id: number;
  episode: string;
  front: string;
  back: string;
}

export const flashcards: Flashcard[] = [
  // Episode 1: Deploying Securely
  { id: 1, episode: "Episode 1: Deploying Securely", front: "What happens when you pass `?search[]=value` instead of `?search=value`?", back: "PHP receives an array instead of string, often triggering errors that expose debug info" },
  { id: 2, episode: "Episode 1: Deploying Securely", front: "What two `.env` values must be changed for production?", back: "`APP_DEBUG=false` and `APP_ENV=production` (not 'local')" },
  { id: 3, episode: "Episode 1: Deploying Securely", front: "Why is `APP_ENV=local` dangerous in production?", back: "Enables dev tools (Telescope, Nova) without authentication" },
  { id: 4, episode: "Episode 1: Deploying Securely", front: "What info does Laravel's debug page expose?", back: "Stack traces, source code, SQL queries, PHP/Laravel versions, logged-in user, middleware chain" },
  { id: 5, episode: "Episode 1: Deploying Securely", front: "What Laravel function in a stack trace signals potential SQL injection?", back: "`whereRaw()` — often used with unsanitized input" },
  { id: 6, episode: "Episode 1: Deploying Securely", front: "How do attackers use version numbers from debug pages?", back: "Look up known vulnerabilities in CVE databases for that specific version" },

  // Episode 2: Missing Authorization
  { id: 7, episode: "Episode 2: Missing Authorization", front: "Why is hiding a button not sufficient security?", back: "Users can access routes directly via URL or crafted requests" },
  { id: 8, episode: "Episode 2: Missing Authorization", front: "Laravel Gate syntax?", back: "`Gate::define('ability', fn(User $user, Model $model) => bool)`" },
  { id: 9, episode: "Episode 2: Missing Authorization", front: "Create a policy for Book model?", back: "`php artisan make:policy BookPolicy --model=Book`" },
  { id: 10, episode: "Episode 2: Missing Authorization", front: "Authorize in controller?", back: "`$this->authorize('update', $book)`" },
  { id: 11, episode: "Episode 2: Missing Authorization", front: "Authorize via route middleware?", back: "`->middleware('can:update,book')`" },
  { id: 12, episode: "Episode 2: Missing Authorization", front: "Why prefer route middleware over controller authorize()?", back: "More visible, harder to forget, can use route groups" },
  { id: 13, episode: "Episode 2: Missing Authorization", front: "How to authorize all CRUD in a resource controller?", back: "`$this->authorizeResource(Book::class, 'book')` in constructor" },
  { id: 14, episode: "Episode 2: Missing Authorization", front: "Return 404 instead of 403 for denied auth?", back: "`return Response::denyAsNotFound()` in policy" },
  { id: 15, episode: "Episode 2: Missing Authorization", front: "Why return 404 instead of 403?", back: "Hides existence of resources from attackers doing recon" },

  // Episode 3: Validation
  { id: 16, episode: "Episode 3: Validation", front: "How can an attacker exploit mass assignment on registration?", back: "Change form field name in DevTools (e.g., `favorite` → `admin`), set to `1`, submit" },
  { id: 17, episode: "Episode 3: Validation", front: "Why is `$fillable` insufficient for security?", back: "It's model-based, not request-based — admin tools may need fields registration shouldn't touch" },
  { id: 18, episode: "Episode 3: Validation", front: "What's wrong with `User::create($request->all())`?", back: "Passes ALL input including injected fields; use `$request->validate()` instead" },
  { id: 19, episode: "Episode 3: Validation", front: "How to get only validated fields from a request?", back: "`$data = $request->validate([...])` returns only fields with validation rules" },
  { id: 20, episode: "Episode 3: Validation", front: "Minimum validation for a string database field?", back: "`['required', 'string', 'max:255']`" },
  { id: 21, episode: "Episode 3: Validation", front: "How to reuse password rules across the app?", back: "`Password::defaults()` in controller, define in `AuthServiceProvider`" },
  { id: 22, episode: "Episode 3: Validation", front: "How to check if password is in known breaches?", back: "`Password::min(8)->uncompromised()` — checks Have I Been Pwned" },
  { id: 23, episode: "Episode 3: Validation", front: "Where do you define default password rules?", back: "`AuthServiceProvider`: `Password::defaults(fn () => Password::min(8)->uncompromised())`" },

  // Episode 4: SQL Injection
  { id: 24, episode: "Episode 4: SQL Injection", front: "Quick test for SQL injection vulnerability?", back: "Enter a single quote (`'`) in input — if it errors, likely vulnerable" },
  { id: 25, episode: "Episode 4: SQL Injection", front: "What does `' OR 1=1 #` do in SQL injection?", back: "Ends string, adds always-true condition, `#` comments out rest of query" },
  { id: 26, episode: "Episode 4: SQL Injection", front: "What is SQLMap?", back: "Automated tool that exploits SQL injection to extract databases, tables, and data" },
  { id: 27, episode: "Episode 4: SQL Injection", front: "What is time-based blind SQL injection?", back: "Uses `SLEEP()` + response timing to extract data character-by-character" },
  { id: 28, episode: "Episode 4: SQL Injection", front: "Why is `whereRaw(\"slug like '%{$search}%'\")` vulnerable?", back: "String concatenation — user input directly in SQL, not parameterized" },
  { id: 29, episode: "Episode 4: SQL Injection", front: "Safe way to do LIKE query in Eloquent?", back: "`->where('slug', 'like', \"%{$search}%\")`" },
  { id: 30, episode: "Episode 4: SQL Injection", front: "Safe way to use whereRaw with user input?", back: "`->whereRaw('slug like ?', [\"%{$search}%\"])` — use `?` placeholder" },
  { id: 31, episode: "Episode 4: SQL Injection", front: "What does parameterization do?", back: "Database receives query + values separately, handles escaping automatically" },

  // Episode 5: XSS (Cross-Site Scripting)
  { id: 32, episode: "Episode 5: XSS (Cross-Site Scripting)", front: "What's the difference between `{{ }}` and `{!! !!}` in Blade?", back: "`{{ }}` escapes HTML (safe), `{!! !!}` outputs raw HTML (vulnerable)" },
  { id: 33, episode: "Episode 5: XSS (Cross-Site Scripting)", front: "What is reflected XSS?", back: "Script in URL/input executes immediately when page loads" },
  { id: 34, episode: "Episode 5: XSS (Cross-Site Scripting)", front: "What is stored XSS?", back: "Script saved to database, executes for anyone viewing the page" },
  { id: 35, episode: "Episode 5: XSS (Cross-Site Scripting)", front: "Why is `{!! nl2br($desc) !!}` vulnerable?", back: "`nl2br()` doesn't escape — any HTML/JS in `$desc` will execute" },
  { id: 36, episode: "Episode 5: XSS (Cross-Site Scripting)", front: "How to safely use `nl2br()` with user input?", back: "`{!! nl2br(e($desc)) !!}` — escape first, then convert newlines" },
  { id: 37, episode: "Episode 5: XSS (Cross-Site Scripting)", front: "What does Laravel's `e()` function do?", back: "Escapes HTML entities (same as `{{ }}` uses internally)" },
  { id: 38, episode: "Episode 5: XSS (Cross-Site Scripting)", front: "How to output pre-escaped HTML with safe `{{ }}` tags?", back: "Wrap in `HtmlString` class — implements `Htmlable`, so `e()` returns it raw" },
  { id: 39, episode: "Episode 5: XSS (Cross-Site Scripting)", front: "Why prefer `{{ }}` everywhere?", back: "Consistent pattern, harder to accidentally introduce XSS" },

  // Episode 6: Markdown Security
  { id: 40, episode: "Episode 6: Markdown Security", front: "Does Markdown escape `<script>` tags?", back: "Yes, but that's not enough — XSS still possible via other vectors" },
  { id: 41, episode: "Episode 6: Markdown Security", front: "How can XSS bypass Markdown's script tag escaping?", back: "`[click me](javascript:alert(1))` — unsafe link protocols" },
  { id: 42, episode: "Episode 6: Markdown Security", front: "What Markdown library does Laravel use internally?", back: "PHP League's CommonMark" },
  { id: 43, episode: "Episode 6: Markdown Security", front: "CommonMark option to escape HTML in Markdown?", back: "`'html_input' => 'escape'`" },
  { id: 44, episode: "Episode 6: Markdown Security", front: "CommonMark option to remove HTML entirely?", back: "`'html_input' => 'strip'`" },
  { id: 45, episode: "Episode 6: Markdown Security", front: "How to block javascript: links in Markdown?", back: "`'allow_unsafe_links' => false`" },
  { id: 46, episode: "Episode 6: Markdown Security", front: "What does `max_nesting_level` prevent?", back: "Resource exhaustion from deeply nested Markdown (DoS)" },
  { id: 47, episode: "Episode 6: Markdown Security", front: "When to use 'escape' vs 'strip' for html_input?", back: "'escape' to see attack attempts (admin view), 'strip' for public" },

  // Episode 7: Sensitive Attributes
  { id: 48, episode: "Episode 7: Sensitive Attributes", front: "Why are APIs/SPAs more dangerous for sensitive model data?", back: "They serialize entire models to JSON and send to browser" },
  { id: 49, episode: "Episode 7: Sensitive Attributes", front: "How to hide attributes from JSON serialization?", back: "`protected $hidden = ['key', 'secret'];` on model" },
  { id: 50, episode: "Episode 7: Sensitive Attributes", front: "Does `$hidden` prevent the attribute from being loaded?", back: "No — it's still in memory, just excluded from serialization" },
  { id: 51, episode: "Episode 7: Sensitive Attributes", front: "How to prevent sensitive data from being loaded at all?", back: "Use `->select(['col1', 'col2'])` to only load specific columns" },
  { id: 52, episode: "Episode 7: Sensitive Attributes", front: "Command to create an API Resource?", back: "`php artisan make:resource BookResource`" },
  { id: 53, episode: "Episode 7: Sensitive Attributes", front: "What method do you implement in an API Resource?", back: "`toArray($request)` — returns array of safe attributes" },
  { id: 54, episode: "Episode 7: Sensitive Attributes", front: "How to use a Resource for a collection?", back: "`BookResource::collection($books)`" },
  { id: 55, episode: "Episode 7: Sensitive Attributes", front: "Why prefer API Resources over `$hidden`?", back: "Centralizes \"what's safe to expose\" — separation of concerns" },

  // Episode 8: Rate Limiting
  { id: 56, episode: "Episode 8: Rate Limiting", front: "Why is rate limiting critical for login forms?", back: "Without it, attackers can try 384k passwords/day via brute force" },
  { id: 57, episode: "Episode 8: Rate Limiting", front: "Laravel Breeze default rate limit for login?", back: "5 attempts per minute" },
  { id: 58, episode: "Episode 8: Rate Limiting", front: "How many passwords can be tried with no rate limiting?", back: "~384,000 per day (~4.45/second)" },
  { id: 59, episode: "Episode 8: Rate Limiting", front: "What middleware provides rate limiting?", back: "`throttle` — aliased in HTTP kernel" },
  { id: 60, episode: "Episode 8: Rate Limiting", front: "Where do you configure rate limiters?", back: "`RouteServiceProvider::configureRateLimiting()`" },
  { id: 61, episode: "Episode 8: Rate Limiting", front: "Why not use IP address alone as throttle key?", back: "Can be bypassed with multiple IPs; use email or user ID instead" },
  { id: 62, episode: "Episode 8: Rate Limiting", front: "How to make throttle key case-insensitive?", back: "`Str::transliterate(Str::lower($email))`" },
  { id: 63, episode: "Episode 8: Rate Limiting", front: "How to apply throttle to a route?", back: "`->middleware('throttle:5,1')` — 5 attempts per 1 minute" },

  // Episode 9: Signed Routes
  { id: 64, episode: "Episode 9: Signed Routes", front: "What are signed routes used for?", back: "Tamper-proof URLs: preview links, password reset, email verification, unsubscribe" },
  { id: 65, episode: "Episode 9: Signed Routes", front: "How to generate a signed URL?", back: "`URL::signedRoute('route.name', ['param' => $value])`" },
  { id: 66, episode: "Episode 9: Signed Routes", front: "How to generate a temporary signed URL?", back: "`URL::temporarySignedRoute('route.name', now()->addMinutes(15), $params)`" },
  { id: 67, episode: "Episode 9: Signed Routes", front: "Middleware to validate signed routes?", back: "`->middleware('signed')`" },
  { id: 68, episode: "Episode 9: Signed Routes", front: "Manual way to check signature validity?", back: "`$request->hasValidSignature()`" },
  { id: 69, episode: "Episode 9: Signed Routes", front: "What happens if you change any part of a signed URL?", back: "Signature becomes invalid — request rejected" },
  { id: 70, episode: "Episode 9: Signed Routes", front: "What query params does a temporary signed URL have?", back: "`?expires=<timestamp>&signature=<hash>`" },
  { id: 71, episode: "Episode 9: Signed Routes", front: "Why is the expiry timestamp secure?", back: "It's included in the signature — changing it invalidates the signature" },

  // Episode 10: Type Juggling
  { id: 72, episode: "Episode 10: Type Juggling", front: "What is type juggling in PHP?", back: "PHP converts types during comparisons with `==` (loose comparison)" },
  { id: 73, episode: "Episode 10: Type Juggling", front: "Why is `'42cf...' == 42` true in PHP 7.4?", back: "String converted to int — takes leading digits, becomes 42" },
  { id: 74, episode: "Episode 10: Type Juggling", front: "What did PHP 8 fix about type juggling?", back: "Converts int to string instead of string to int for comparisons" },
  { id: 75, episode: "Episode 10: Type Juggling", front: "What type juggling vulnerability still exists in PHP 8?", back: "`true == 'any_string'` still returns true (boolean comparison)" },
  { id: 76, episode: "Episode 10: Type Juggling", front: "How do attackers exploit type juggling in Laravel?", back: "Send JSON payload `{\"key\": true}` — JSON preserves boolean type" },
  { id: 77, episode: "Episode 10: Type Juggling", front: "What's the difference between `==` and `===`?", back: "`==` does type coercion, `===` checks type AND value (strict)" },
  { id: 78, episode: "Episode 10: Type Juggling", front: "When should you use `===` vs `==`?", back: "Always use `===` unless you specifically need type coercion" },
  { id: 79, episode: "Episode 10: Type Juggling", front: "What is `hash_equals()` for?", back: "Timing-safe string comparison — prevents timing attacks on secrets" },

  // Episode 11: Secure Random Functions
  { id: 80, episode: "Episode 11: Secure Random Functions", front: "Why is `md5(time())` insecure for tokens?", back: "If you know approximate creation time, iterate timestamps to crack it" },
  { id: 81, episode: "Episode 11: Secure Random Functions", front: "How can attackers guess creation time?", back: "`created_at`, `updated_at` fields, incrementing IDs in API responses" },
  { id: 82, episode: "Episode 11: Secure Random Functions", front: "What's wrong with `uniqid()`?", back: "Just uses current time in milliseconds — easily predictable" },
  { id: 83, episode: "Episode 11: Secure Random Functions", front: "Why avoid `rand()` and `mt_rand()` for security?", back: "Not cryptographically secure — predictable with enough samples" },
  { id: 84, episode: "Episode 11: Secure Random Functions", front: "Secure way to generate random integer in PHP?", back: "`random_int($min, $max)`" },
  { id: 85, episode: "Episode 11: Secure Random Functions", front: "Secure way to generate random string in Laravel?", back: "`Str::random($length)`" },
  { id: 86, episode: "Episode 11: Secure Random Functions", front: "How to spot a likely MD5 hash?", back: "32-character string with only 0-9 and a-f (hexadecimal)" },
  { id: 87, episode: "Episode 11: Secure Random Functions", front: "What functions does PHP docs recommend for secure randomness?", back: "`random_int()`, `random_bytes()`, `openssl_random_pseudo_bytes()`" },

  // Episode 12: Deserialization Attacks
  { id: 88, episode: "Episode 12: Deserialization Attacks", front: "Why is `unserialize()` dangerous with user input?", back: "It recreates objects and runs magic methods — attackers can execute arbitrary code" },
  { id: 89, episode: "Episode 12: Deserialization Attacks", front: "What is PHPGGC?", back: "Tool that generates deserialization attack payloads for PHP frameworks" },
  { id: 90, episode: "Episode 12: Deserialization Attacks", front: "What can attackers do with a deserialization vulnerability?", back: "Full RCE: access config, database, spawn reverse shell" },
  { id: 91, episode: "Episode 12: Deserialization Attacks", front: "How to spot a serialized PHP string?", back: "Starts with `O:` (object), `a:` (array), or `s:` (string) followed by size/type info" },
  { id: 92, episode: "Episode 12: Deserialization Attacks", front: "Safe alternative to serialize for exports?", back: "`json_encode()` / `json_decode()` — no code execution risk" },
  { id: 93, episode: "Episode 12: Deserialization Attacks", front: "Why are Laravel cookies safe despite using serialize?", back: "They're encrypted — attacker can't modify the serialized value" },
  { id: 94, episode: "Episode 12: Deserialization Attacks", front: "When is serialize() safe to use?", back: "Internal systems only: queues, cache, encrypted cookies — never user-accessible data" },
  { id: 95, episode: "Episode 12: Deserialization Attacks", front: "What should you do if you must serialize user-accessible data?", back: "Encrypt it so it can't be modified: `encrypt(serialize($data))`" },
];

export const episodes = [
  "All Episodes",
  "Episode 1: Deploying Securely",
  "Episode 2: Missing Authorization",
  "Episode 3: Validation",
  "Episode 4: SQL Injection",
  "Episode 5: XSS (Cross-Site Scripting)",
  "Episode 6: Markdown Security",
  "Episode 7: Sensitive Attributes",
  "Episode 8: Rate Limiting",
  "Episode 9: Signed Routes",
  "Episode 10: Type Juggling",
  "Episode 11: Secure Random Functions",
  "Episode 12: Deserialization Attacks",
];
