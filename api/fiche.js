import app from '../backend/server.js';

export default function handler(req, res) {
  req.url = '/fiche';
  return app(req, res);
}

