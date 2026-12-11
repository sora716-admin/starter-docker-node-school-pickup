// School Pickup Authorization (Fastify, style B). Forwards uploads to the FaceOnLive liveness service.
const path = require('node:path');
const Fastify = require('fastify');

const SDK_URL = process.env.FACE_SDK_URL || 'http://127.0.0.1:8093';
const app = Fastify({ logger: false });

app.register(require('@fastify/multipart'), { limits: { fileSize: 10 * 1024 * 1024 } });
app.register(require('@fastify/static'), { root: path.join(__dirname, 'frontend') });

async function checkLiveness(buffer) {
  const res = await fetch(`${SDK_URL}/api/v1/liveness/detect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: buffer.toString('base64') }),
  });
  const data = await res.json();
  if (!('pass' in data)) {
    const err = new Error(data.message || 'liveness check failed');
    err.statusCode = 422;
    throw err;
  }
  return { passed: data.pass, score: data.score, result: data.result };
}

app.post('/api/verify', async (request, reply) => {
  const part = await request.file();
  if (!part) return reply.code(400).send({ error: 'image is required' });
  try {
    return await checkLiveness(await part.toBuffer());
  } catch (err) {
    return reply.code(err.statusCode || 503).send({ error: err.message });
  }
});

const port = Number(process.env.PORT) || 8000;
app.listen({ port, host: '0.0.0.0' }).then(() => console.log(`School Pickup Authorization on port ${port}`));
