Chat With Page:

GitHub Link:
  (https://github.com/Kkirythika/chat-page.git)


Project Overview:

This project adds a “Chat with Page” AI feature to a static webpage using ReactJS.  
Users can ask questions related to the page content.  
The AI assistant reads only the visible content of the page and responds based on that content.


1. AI API Used and Why:

This project uses the OpenRouter API.

Reason for choosing OpenRouter:
- Free-tier available for testing
- OpenAI-compatible request format
- Easy integration using fetch in ReactJS
- Supports multiple AI models
- Suitable for context-based answering

The AI is restricted to answer strictly from the provided webpage content.


2. How the AI Works:

- The page content is dynamically extracted using:
  document.getElementById("mainContent").innerText;

- The extracted content is combined with the user’s question.
- A structured prompt is sent to the OpenRouter API.
- The AI generates a response strictly based on that page content.
- If the answer is not found in the page, it responds:
  "Answer not found in the provided page."


3. How to Generate an API Key for Testing:

To test this project:

1. Visit https://openrouter.ai
2. Create an account or log in
3. Go to Dashboard
4. Click “Create API Key”
5. Copy the generated key
6. Create a file named .env in the project root folder
7. Add the following line:

   REACT_APP_OPENROUTER_KEY=your_generated_api_key_here

8. Save the file
9. Restart the React development server


4. Important Security Note:

The personal API key is NOT hardcoded in the project.

A placeholder variable is used in the code:

   const API_KEY = 'INSERT_KEY_HERE';

Or accessed securely using:

   process.env.REACT_APP_OPENROUTER_KEY

The .env file is added to .gitignore so that it is not uploaded to the public GitHub repository.


5. Acceptance Criteria Verification

✔ The Chat UI matches the visual style (colors and fonts) of the existing page.  
✔ The sidebar opens and closes smoothly with CSS transition.  
✔ When asked “What is the projected population for 2050?”, the AI answers “9.7 billion”, confirming it reads the page content.  
✔ The code is clean, properly indented, and structured into separate components.