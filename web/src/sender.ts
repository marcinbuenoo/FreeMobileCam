const preview = document.querySelector<HTMLVideoElement>("#preview")!;
const startButton = document.querySelector<HTMLButtonElement>("#start")!;
const stopButton = document.querySelector<HTMLButtonElement>("#stop")!;
const statusText = document.querySelector<HTMLParagraphElement>("#status")!;

let stream: MediaStream | null = null;

async function start(): Promise<void> {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });

    preview.srcObject = stream;

    startButton.disabled = true;
    stopButton.disabled = false;
    statusText.textContent = "Camera on";
  } catch (error) {
    const name = error instanceof Error ? error.name : "Unknown error";
    statusText.textContent = `Could not start: ${name}`;
  }
}

function stop(): void {
  // TODO (step 1): release the camera and microphone, then reset the UI.
}

startButton.addEventListener("click", start);
stopButton.addEventListener("click", stop);
