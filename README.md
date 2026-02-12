<img width="1917" height="933" alt="Screenshot 2026-02-12 161925" src="https://github.com/user-attachments/assets/4dc352c3-bf42-4604-af3e-9919b6502b25" />

🚀 Understanding Access Token Generation & Protected Routes (React + Node.js)

Recently, I implemented authentication in my full-stack project using JWT (JSON Web Tokens) and explored how secure login systems work behind the scenes.

Here’s a quick breakdown of what I implemented:

🔐 1️⃣ Access Token Generation (Backend)
After verifying user credentials in Node.js + Express, I generated an access token using jwt.sign().
The token contains user information (payload), is signed with a secret key, and has an expiration time for security.

This ensures that:

Only authenticated users receive a valid token

Tokens expire automatically to reduce security risks

💾 2️⃣ Storing the Token (Frontend - React)
Once login is successful, the frontend stores the access token in localStorage.
This helps in:

Maintaining login state even after page refresh

Sending the token in request headers for protected API calls

🛡 3️⃣ Protected Routes (React Router)
To restrict unauthorized access, I created a Protected Route component that checks if the access token exists before rendering a page.
If the token is missing, the user is redirected to the login page.

This ensures:

Secure navigation

Restricted access to private pages like dashboard/profile

Better user experience

🔄 Authentication Flow I Implemented:

User logs in

Backend validates credentials

JWT access token is generated

Token is stored in localStorage

Token is sent in headers for future requests

Protected routes allow only authenticated users

📌 Key Takeaways:

jwt.sign() is used to securely generate tokens

Token-based authentication is stateless and scalable

Protected routes enhance frontend security

Understanding authentication is essential for real-world applications

Building this feature gave me practical insight into how modern web applications manage authentication securely.

Always learning and improving as a Full Stack Developer 🚀
