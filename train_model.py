# train_model.py (Final Corrected Version)
import joblib
import numpy as np
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score
import tensorflow as tf

print("Fetching MNIST Dataset using TensorFlow/Keras...")
# Load data using the reliable Keras dataset loader
(X_train, y_train), (X_test, y_test) = tf.keras.datasets.mnist.load_data()

# We will train on the training data provided by Keras for efficiency
# Reshape the data from (28, 28) to (784,) and normalize
X_train_flat = X_train.reshape(X_train.shape[0], -1) / 255.0
X_test_flat = X_test.reshape(X_test.shape[0], -1) / 255.0

print("Dataset fetched. Training model...")

# Create and train the Support Vector Classifier model with probability enabled
# --- THIS IS THE CORRECTED LINE ---
model = SVC(gamma='scale', random_state=42, probability=True)
# --------------------------------

print("Training is in progress. This will take several minutes...")
model.fit(X_train_flat, y_train)

print("Model trained!")

# Test the model
y_pred = model.predict(X_test_flat)
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {accuracy:.4f}")

# Save the trained model to a file
print("Saving model to 'mnist_model.pkl'...")
joblib.dump(model, 'mnist_model.pkl')

print("Done! Your new model is ready.")