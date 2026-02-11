# Handwritten Digit Recognition using SVM and Django

## Overview

This project demonstrates **handwritten digit recognition** using the **MNIST dataset** and a **Support Vector Machine (SVM)**. The trained model is saved and can later be used in a Django application to predict digits.

- **Machine Learning Part:** Train an SVM model on MNIST digits (0–9).
- **Web App Part (Django):** Use the trained model to predict handwritten digits uploaded through a web interface.

---

## Features

- Train an SVM model on the MNIST dataset.
- Normalize and flatten handwritten digit images for training.
- Save the trained model as `mnist_model.pkl`.
- Check the model accuracy on the test set.
- Django backend for serving predictions (optional extension).

---

## Requirements

Make sure you have **Python 3.8+** installed.  
Install the required packages:

```bash
pip install numpy tensorflow scikit-learn joblib django
