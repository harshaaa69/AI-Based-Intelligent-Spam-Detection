import pandas as pd # type: ignore
import joblib # type: ignore
from sklearn.feature_extraction.text import TfidfVectorizer # type: ignore
from sklearn.naive_bayes import MultinomialNB # type: ignore

data = {
    "message": [
        "Congratulations you won a free prize",
        "Claim your free lottery now",
        "You have won cash reward",
        "Urgent offer click this link",
        "Hello, how are you",
        "Meeting is scheduled tomorrow",
        "Please submit your assignment",
        "Let us discuss the project today"
    ],
    "label": [
        "spam",
        "spam",
        "spam",
        "spam",
        "not spam",
        "not spam",
        "not spam",
        "not spam"
    ]
}

df = pd.DataFrame(data)

vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(df["message"])
y = df["label"]

model = MultinomialNB()
model.fit(X, y)

joblib.dump(model, "spam_model.pkl")
joblib.dump(vectorizer, "vectorizer.pkl")

print("Model trained successfully.")