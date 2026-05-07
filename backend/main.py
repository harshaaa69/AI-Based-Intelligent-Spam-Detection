import json
import re
import string

import joblib
from fastapi import Depends, FastAPI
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


@app.get("/")
def home():
    return {"message": "AI-Based Intelligent Spam Detection API is running"}


@app.post("/predict")
def predict_spam(data: MessageRequest, database: Session = Depends(get_database)):
    cleaned_message = clean_text(data.message)

    message_vector = vectorizer.transform([cleaned_message])

    prediction = model.predict(message_vector)[0]

    record = PredictionHistory(
        message=data.message,
        prediction=prediction
    )

    database.add(record)
    database.commit()
    database.refresh(record)

    return {
        "message": data.message,
        "prediction": prediction
    }


@app.get("/history")
def get_prediction_history(database: Session = Depends(get_database)):
    history = database.query(PredictionHistory).order_by(PredictionHistory.id.desc()).all()

    return history


@app.delete("/history")
def clear_prediction_history(database: Session = Depends(get_database)):
    database.query(PredictionHistory).delete()

    database.commit()

    return {
        "message": "History cleared successfully"
    }


@app.get("/metrics")
def get_model_metrics():
    with open("reports/model_metrics.json", "r") as file:
        metrics = json.load(file)

    return metrics