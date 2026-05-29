from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout
import numpy as np
from PIL import Image
import io

app = Flask(__name__)
CORS(app)

print("Membangun kerangka AI...")
model = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(224, 224, 3)),
    MaxPooling2D(2, 2),
    
    Conv2D(64, (3,3), activation='relu'),
    MaxPooling2D(2,2),
    
    Conv2D(128, (3,3), activation='relu'),
    MaxPooling2D(2,2),
    
    Flatten(),
    Dense(128, activation='relu'),
    Dropout(0.5),
    Dense(4, activation='softmax')
])

print("Menyuntikkan ingatan (bobot) dari Colab...")
model.load_weights('model_cacar.keras') 
print("Model berhasil dimuat 100% tanpa error!")

CLASS_NAMES = ['Cacar Air (Varicella)', 'Cacar Api (Herpes Zoster)', 'Cacar Monyet (Mpox)', 'Bukan Cacar / Kulit Sehat']

@app.route('/prediksi', methods=['POST'])
def prediksi():
    if 'file' not in request.files:
        return jsonify({'error': 'Tidak ada gambar yang diunggah'})
    
    file = request.files['file']
    
    try:
        image = Image.open(io.BytesIO(file.read())).convert('RGB')
        image = image.resize((224, 224))
        
        image_arr = np.array(image) / 255.0
        
        image_arr = np.expand_dims(image_arr, axis=0)
        
        prediksi_ai = model.predict(image_arr)
        
        index_tertinggi = np.argmax(prediksi_ai)
        nama_penyakit = CLASS_NAMES[index_tertinggi]
        persentase_akurasi = float(np.max(prediksi_ai)) * 100
        
        return jsonify({
            'status': 'sukses',
            'penyakit': nama_penyakit,
            'akurasi': round(persentase_akurasi, 2)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)})

if __name__ == '__main__':
    app.run(debug=True, port=5000)