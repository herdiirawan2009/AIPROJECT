const imageInput = document.getElementById("image-input");
const previewPanel = document.getElementById("preview-panel");
const previewImage = document.getElementById("image-preview");
const previewText = document.getElementById("preview-text");
const uploadArea = document.getElementById("upload-area");
const diagnoseBtn = document.getElementById("diagnose-btn");
const loadingState = document.getElementById("loading-state");
const resultCard = document.getElementById("result-card");
const cnnResult = document.getElementById("cnn-result");
const expertResult = document.getElementById("expert-system-result");
const conclusionText = document.getElementById("conclusion-text");

function showPreview(file) {
  if (!file || !file.type.startsWith("image/")) {
    previewImage.style.display = "none";
    previewText.textContent =
      "Format tidak didukung. Silakan pilih file gambar.";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    previewImage.src = reader.result;
    previewImage.style.display = "block";
    previewText.textContent = "Foto siap untuk dianalisis.";
  };
  reader.readAsDataURL(file);
}

imageInput.addEventListener("change", (event) => {
  const [file] = event.target.files;
  showPreview(file);
});

["dragenter", "dragover"].forEach((eventName) => {
  uploadArea.addEventListener(eventName, (event) => {
    event.preventDefault();
    event.stopPropagation();
    uploadArea.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  uploadArea.addEventListener(eventName, (event) => {
    event.preventDefault();
    event.stopPropagation();
    uploadArea.classList.remove("dragover");
  });
});

uploadArea.addEventListener("drop", (event) => {
  const [file] = event.dataTransfer.files;
  if (file) {
    imageInput.files = event.dataTransfer.files;
    showPreview(file);
  }
});

diagnoseBtn.addEventListener("click", () => {
  resultCard.classList.add("hidden");
  diagnoseBtn.disabled = true;
  diagnoseBtn.style.opacity = "0.7";
  loadingState.classList.remove("hidden");

  setTimeout(() => {
    loadingState.classList.add("hidden");
    diagnoseBtn.disabled = false;
    diagnoseBtn.style.opacity = "1";
    resultCard.classList.remove("hidden");

    cnnResult.textContent =
      "Identifikasi Visual: Petunjuk awal menunjukkan pola ruam yang mirip dengan varicella atau herpes zoster.";
    expertResult.textContent =
      "Analisis Gejala: Kombinasi demam dan sensasi gatal/perih memberikan indikasi awal yang penting.";
    conclusionText.textContent =
      "Hasil ini masih berupa estimasi awal. Mohon konsultasikan ke dokter kulit untuk diagnosis definitif dan tindakan medis lanjut.";
  }, 3000);
});
