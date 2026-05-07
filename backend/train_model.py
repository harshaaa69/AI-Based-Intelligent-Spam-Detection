import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB


messages = [
    "Congratulations you have won a free iPhone",
    "Claim your lottery reward now",
    "Win money instantly by clicking here",
    "Urgent offer available only today",
    "Get free cash reward now",
    "Exclusive deal click the link now",
    "You are selected for a free vacation",
    "Claim your free gift card",
    "Free entry in a weekly competition",
    "Earn money quickly from home",
    "Limited time offer claim now",
    "Click here to win exciting prizes",
    "Your account has won a reward",
    "Free recharge available today",
    "You have been selected as a winner",
    "Meeting is scheduled tomorrow",
    "Please submit your assignment",
    "Can we discuss the project today",
    "Let us meet after lunch",
    "Your notes are ready for review",
    "Hello how are you doing",
    "Please call me when free",
    "Project presentation starts at 10 AM",
    "The class is postponed today",
    "Your order has been delivered",
    "Can you send the report",
    "Happy birthday have a great day",
    "Lunch meeting confirmed",
    "The interview is scheduled for tomorrow",
    "Team meeting link has been shared"
]

labels = [
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam",
    "not spam"
]

data = pd.DataFrame({
    "message": messages,
    "label": labels
})

vectorizer = TfidfVectorizer()

features = vectorizer.fit_transform(data["message"])

model = MultinomialNB()

model.fit(features, data["label"])

joblib.dump(model, "spam_model.pkl")
joblib.dump(vectorizer, "vectorizer.pkl")

print("Model trained successfully")