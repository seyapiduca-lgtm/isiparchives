// Simple key-value API backed by Netlify Blobs.
// GET    /api/kv?key=xyz     -> { key, value } or 404
// POST   /api/kv?key=xyz     -> body: { value }, stores it
// DELETE /api/kv?key=xyz     -> deletes it

const { getStore } = require('@netlify/blobs');

exports.handler = async (event) => {
  const store = getStore('isip-archives');
  const key = event.queryStringParameters && event.queryStringParameters.key;

  if (!key) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Missing "key" query parameter' }) };
  }

  try {
    if (event.httpMethod === 'GET') {
      const value = await store.get(key);
      if (value === null || value === undefined) {
        return { statusCode: 404, body: JSON.stringify({ error: 'not found' }) };
      }
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value }),
      };
    }

    if (event.httpMethod === 'POST' || event.httpMethod === 'PUT') {
      const parsed = JSON.parse(event.body || '{}');
      await store.set(key, parsed.value);
      return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    }

    if (event.httpMethod === 'DELETE') {
      await store.delete(key);
      return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    }

    return { statusCode: 405, body: 'Method not allowed' };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
