// Class-based capture helper. Posts a JPEG selfie to your backend, which calls the
// FaceOnLive SDK. Adjust the endpoint and response fields to match your server.
class SelfieCheck {
  constructor(endpoint) {
    this.endpoint = endpoint;
    this.video = document.getElementById("camera");
    this.canvas = document.getElementById("snapshot");
    this.button = document.getElementById("capture");
    this.status = document.getElementById("status");
    this.result = document.getElementById("result");
    this.button.addEventListener("click", () => this.run());
  }

  async start() {
    try {
      this.video.srcObject = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" }, audio: false,
      });
    } catch {
      this.status.textContent = "Camera not available.";
      this.button.disabled = true;
    }
  }

  snapshot() {
    this.canvas.width = this.video.videoWidth;
    this.canvas.height = this.video.videoHeight;
    this.canvas.getContext("2d").drawImage(this.video, 0, 0);
    return new Promise((resolve) => this.canvas.toBlob(resolve, "image/jpeg", 0.92));
  }

  async run() {
    this.button.disabled = true;
    this.status.textContent = "Working on it...";
    this.result.hidden = true;
    try {
      const form = new FormData();
      form.append("image", await this.snapshot(), "selfie.jpg");
      const res = await fetch(this.endpoint, { method: "POST", body: form });
      if (!res.ok) throw new Error(`status ${res.status}`);
      const data = await res.json();
      this.status.textContent = data.passed ? "Match and liveness passed." : "Check failed. Try again.";
      this.result.textContent = JSON.stringify(data, null, 2);
      this.result.hidden = false;
    } catch (err) {
      this.status.textContent = "Request failed: " + err.message;
    } finally {
      this.button.disabled = false;
    }
  }
}

new SelfieCheck("/api/verify").start();
