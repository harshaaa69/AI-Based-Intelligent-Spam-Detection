import json
import re
import string

import joblib
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import PredictionHistory, SessionLocal


app = FastAPI(title="AI-Based Intelligent Spam Detection")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("models/spam_model.pkl")
vectorizer = joblib.load("models/vectorizer.pkl")


class MessageRequest(BaseModel):
    message: str


def get_database():
    database = SessionLocal()

    try:
        yield database
    finally:
        database.close()


def clean_text(text):
    text = text.lower()

    text = text.translate(
        str.maketrans("", "", string.punctuation)
    )

    text = re.sub(r"\s+", " ", text).strip()

    return text


def format_prediction(prediction):
    if prediction == "ham":
        return "not spam"

    return prediction


@app.get("/")
def home():
    return {
        "message": "AI-Based Intelligent Spam Detection API is running"
    }


@app.post("/predict")
def predict_spam(
    data: MessageRequest,
    database: Session = Depends(get_database)
):
    message = data.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )

    if len(message) > 300:
        raise HTTPException(
            status_code=400,
            detail="Message exceeds maximum length"
        )

    cleaned_message = clean_text(message)

    message_vector = vectorizer.transform(
        [cleaned_message]
    )

    model_prediction = model.predict(
        message_vector
    )[0]

    prediction = format_prediction(
        model_prediction
    )

    record = PredictionHistory(
        message=message,
        prediction=prediction
    )

    database.add(record)

    database.commit()

    database.refresh(record)

    return {
        "message": message,
        "prediction": prediction
    }


@app.get("/history")
def get_prediction_history(
    database: Session = Depends(get_database)
):
    history = database.query(
        PredictionHistory
    ).order_by(
        PredictionHistory.id.desc()
    ).all()

    return history


@app.delete("/history")
def clear_prediction_history(
    database: Session = Depends(get_database)
):
    database.query(
        PredictionHistory
    ).delete()

    database.commit()

    return {
        "message": "History cleared successfully"
    }


@app.get("/metrics")
def get_model_metrics():
    with open(
        "reports/model_metrics.json",
        "r"
    ) as file:
        metrics = json.load(file)

    return metrics


@app.get("/analytics")
def get_prediction_analytics(
    database: Session = Depends(get_database)
):
    total_predictions = database.query(
        PredictionHistory
    ).count()

    spam_count = database.query(
        PredictionHistory
    ).filter(
        PredictionHistory.prediction == "spam"
    ).count()

    safe_count = database.query(
        PredictionHistory
    ).filter(
        PredictionHistory.prediction == "not spam"
    ).count()

    if total_predictions > 0:
        spam_percentage = round(
            (spam_count / total_predictions) * 100,
            2
        )

        safe_percentage = round(
            (safe_count / total_predictions) * 100,
            2
        )
    else:
        spam_percentage = 0
        safe_percentage = 0

    latest_prediction = database.query(
        PredictionHistory
    ).order_by(
        PredictionHistory.id.desc()
    ).first()

    return {
        "total_predictions": total_predictions,
        "spam_count": spam_count,
        "safe_count": safe_count,
        "spam_percentage": spam_percentage,
        "safe_percentage": safe_percentage,
        "latest_prediction":
            latest_prediction.prediction
            if latest_prediction
            else None
    }