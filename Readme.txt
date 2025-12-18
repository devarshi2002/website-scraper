Project Title
Company Discovery & Web Scraping Tool (Node.js)

Description
This Node.js application accepts a user-provided search query or a set of seed URLs and extracts basic company information such as company name, website URL, and contact details (email/phone if available).

Implemented Core Requirements
1. Input Handling and Query Execution

Accepts:
A search query (e.g., cloud computing startups in India)
OR comma-separated seed URLs

Automatically detects input type
Validates URLs for:
Proper formatting
Reachability before scraping

2. Basic Data Extraction (Level 1 – Basic)
For each company, the tool extracts:
Company Name
Website URL
Basic Contact Information (email or phone, if available)

3. Output
Extracted data is stored in a structured JSON format
Output file:
output.json

4. Error Handling
Handles network errors and missing data gracefully
Displays clear error messages for invalid or unreachable pages

Technologies Used
Node.js
Axios
Cheerio

How to Run
Install dependencies
npm install

Run the application
node index.js

Enter a search query or comma-separated URLs when prompted.
Assumptions
Only publicly accessible websites are scraped
Some websites may not provide contact details
JavaScript-rendered content is not handled in this version

Conclusion
This project demonstrates a simple, clear, and functional web scraping solution that fulfills all Level 1 (Basic) requirements specified in the assignment.
