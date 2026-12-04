import app from '../backend/server.js';

export default function handler(req, res) {
  req.url = '/chat';
  return app(req, res);
}

