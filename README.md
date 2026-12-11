# Linux Docker Node.js starter: School Pickup Authorization

> Check that an adult collecting a child is on the authorized list.

**Engine:** Liveness service, port 8093  
**Deployment:** On-premise Linux or Docker  
**Language:** JavaScript  
**SDK repo:** [Face-Liveness-Detection-SDK-Linux](https://github.com/FaceOnLive/Face-Liveness-Detection-SDK-Linux)

## About the use case

Authorization lists change often. Keep enrolment under the school's control and log every pickup decision.

## Files

- `server.js`
- `package.json`
- `Dockerfile`

## Run it

1. Run `npm install`.
2. Start the liveness service on port 8093 and activate it.
3. Run `node server.js`, or `FACE_SDK_URL=http://127.0.0.1:8093 node server.js`.

## How it works

```
Browser  ->  Backend (JavaScript, :8000)  ->  FaceOnLive service (:8093)  ->  decision
```

The SDK does the biometric work on-premise. This project only moves data between the screen and the SDK and turns the result into a decision.

## Troubleshooting

- **Error -19, image not suitable.** Send a clear, decodable JPEG with one face.
- **No authentication on the service.** Keep it on 127.0.0.1 or behind a gateway before exposing it.

## Configuration

| Setting | Default | Purpose |
|---|---|---|
| `FACE_SDK_URL` | `http://127.0.0.1:8093` | Address of the on-premise service |
| `PORT` | `8000` | Port for this backend |

Thanks for looking. The backend layer is intentionally small so you can swap in your own service code.
