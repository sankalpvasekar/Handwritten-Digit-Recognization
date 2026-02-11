from django.shortcuts import render
from django.http import JsonResponse
from django.conf import settings
from .models import Prediction
import joblib
import numpy as np
from PIL import Image
import base64
import io
import os

MODEL_PATH = os.path.join(settings.BASE_DIR, 'mnist_model.pkl')
model = joblib.load(MODEL_PATH)

def index(request):
    """Renders the main page and fetches the last 5 predictions for the history."""
    history = Prediction.objects.all().order_by('-created_at')[:5]
    return render(request, 'recognizer/index.html', {'history': history})

def predict_digit(request):
    """Handles the prediction request, saves it, and returns the result."""
    if request.method == 'POST':
        image_data = request.POST.get('image_data')

        _, img_str = image_data.split(';base64,')
        image_bytes = base64.b64decode(img_str)
        img = Image.open(io.BytesIO(image_bytes)).convert('L')
        img = img.resize((28, 28), Image.Resampling.LANCZOS)

        img_array = np.array(img)
        img_flat = img_array.flatten().reshape(1, -1) / 255.0

        probabilities = model.predict_proba(img_flat)
        confidence = np.max(probabilities) * 100
        prediction = model.predict(img_flat)[0]
        digit = str(prediction)

        # Save to the database for the history view
        Prediction.objects.create(
            image_data=image_data,
            prediction=digit,
            confidence=confidence
        )

        return JsonResponse({
            'prediction': digit,
            'confidence': f'{confidence:.2f}'
        })
    return JsonResponse({'error': 'Invalid request method'}, status=405)