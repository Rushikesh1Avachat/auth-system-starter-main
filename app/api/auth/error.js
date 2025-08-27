// pages/api/auth/error.js

export default function handler(req, res) {
  if (req.method === 'GET') {
    // Handle the GET request to /api/auth/error
    // For example, you might render an error page or return a JSON response
    res.status(200).json({ message: 'An error occurred during authentication.' });
  } else {
    // Handle other HTTP methods if necessary
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}