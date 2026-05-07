from fastapi import FastAPI, Depends  # type: ignore
from fastapi.middleware.cors import CORSMiddleware  # type: ignore
from pydantic import BaseModel # type: ignore
from sqlalchemy.orm import Session # type: ignore
import joblib # type: ignore

from database import SessionLocal, PredictionHistory

app = FastAPI(title="AI-Based Intelligent Spam Detection")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("spam_model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

class MessageInput(BaseModel):
    message: str

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def home():
    return {"message": "AI-Based Intelligent Spam Detection API is running"}

@app.post("/predict")
def predict_spam(data: MessageInput, db: Session = Depends(get_db)):
    transformed_text = vectorizer.transform([data.message])
    prediction = model.predict(transformed_text)[0]

    history = PredictionHistory(
        message=data.message,
        prediction=prediction
    )

    db.add(history)
    db.commit()
    db.refresh(history)

    return {
        "message": data.message,
        "prediction": prediction
    }

@app.get("/history")
def get_history(db: Session = Depends(get_db)):
    records = db.query(PredictionHistory).order_by(PredictionHistory.id.desc()).all()
    return records