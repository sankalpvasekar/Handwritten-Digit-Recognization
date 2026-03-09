# Handwritten Digit Recognization

## 🎥 YouTube Demo
(Add YouTube video link here after upload)

## Project Description
A web-based handwritten digit recognition system using Support Vector Machine (SVM) and Django. The application allows users to draw digits on a canvas and get real-time predictions using a machine learning model trained on the MNIST dataset.

## Tech Stack
- **Backend**: Django 4.2.23
- **Machine Learning**: Scikit-learn SVM, TensorFlow (for MNIST dataset)
- **Image Processing**: Pillow, NumPy
- **Model Serialization**: Joblib
- **Database**: SQLite (for prediction history)

## How to Run

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Train the Model
```bash
python train_model.py
```
This will download the MNIST dataset and train an SVM model, saving it as `mnist_model.pkl`.

### 3. Set Up Django Database
```bash
python manage.py migrate
```

### 4. Run the Development Server
```bash
python manage.py runserver
```

### 5. Access the Application
Open your browser and navigate to `http://localhost:8000` to start using the digit recognition interface.

## Local Server (Optional)
For production deployment, use:
```bash
python manage.py runserver 0.0.0.0:8000
```

## Features
- Real-time digit prediction from hand-drawn input
- Prediction history tracking
- Confidence scoring for predictions
- Clean, responsive web interface
