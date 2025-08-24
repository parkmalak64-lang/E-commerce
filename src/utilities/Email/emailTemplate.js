export const emailTemplate = (url) => {
  return (`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Email Verification</title>
        <style>
            body { font-family: sans-serif; background-color: #f4f4f4; text-align: center; padding: 20px; }
            .container { background-color: #ffffff; margin: auto; padding: 40px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); max-width: 600px; }
            .button { background-color: #007BFF; color: white; padding: 15px 25px; text-decoration: none; border-radius: 5px; font-weight: bold; }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>Welcome to E-commerce API!</h2>
            <p>Please click the button below to verify your email address.</p>
            <a href="${url}" class="button">Verify My Account</a>
            <p style="margin-top: 20px;">If the button doesn't work, copy and paste the following link into your browser:</p>
            <p><a href="${url}">${url}</a></p>
        </div>
    </body>
    </html>
  `);
};