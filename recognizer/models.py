from django.db import models

class Prediction(models.Model):
    image_data = models.TextField()
    prediction = models.CharField(max_length=2)
    confidence = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Predicted {self.prediction} with {self.confidence:.2f}% confidence"