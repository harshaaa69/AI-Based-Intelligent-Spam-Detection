import json
import re
import string

import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score
)
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.svm import LinearSVC


def clean_text(text):
    text = str(text).lower()

    text = text.translate(
        str.maketrans("", "", string.punctuation)
    )

    text = re.sub(r"\s+", " ", text).strip()

    return text


data = pd.read_csv(
    "data/spam.csv",
    encoding="latin-1"
)

data = data.rename(
    columns={
        "v1": "label",
        "v2": "message"
    }
)

data = data[["label", "message"]]

data = data.dropna()

data["message"] = data["message"].apply(clean_text)

features = data["message"]
labels = data["label"]

x_train, x_test, y_train, y_test = train_test_split(
    features,
    labels,
    test_size=0.2,
    random_state=42,
    stratify=labels
)

vectorizer = TfidfVectorizer(
    stop_words="english",
    ngram_range=(1, 2),
    max_features=5000
)

x_train_vectorized = vectorizer.fit_transform(x_train)
x_test_vectorized = vectorizer.transform(x_test)

models = {
    "Naive Bayes": MultinomialNB(),
    "Logistic Regression": LogisticRegression(max_iter=1000),
    "Linear SVM": LinearSVC()
}

results = []
best_model = None
best_model_name = ""
best_f1_score = 0
best_predictions = None

print("\nModel Training Results\n")

for model_name, current_model in models.items():
    current_model.fit(x_train_vectorized, y_train)

    predictions = current_model.predict(x_test_vectorized)

    accuracy = accuracy_score(y_test, predictions)

    precision = precision_score(
        y_test,
        predictions,
        pos_label="spam"
    )

    recall = recall_score(
        y_test,
        predictions,
        pos_label="spam"
    )

    f1 = f1_score(
        y_test,
        predictions,
        pos_label="spam"
    )

    result = {
        "model": model_name,
        "accuracy": round(accuracy, 2),
        "precision": round(precision, 2),
        "recall": round(recall, 2),
        "f1_score": round(f1, 2)
    }

    results.append(result)

    print(model_name)
    print(f"Accuracy  : {accuracy:.2f}")
    print(f"Precision : {precision:.2f}")
    print(f"Recall    : {recall:.2f}")
    print(f"F1 Score  : {f1:.2f}")
    print("-" * 30)

    if f1 > best_f1_score:
        best_f1_score = f1
        best_model = current_model
        best_model_name = model_name
        best_predictions = predictions

matrix = confusion_matrix(
    y_test,
    best_predictions,
    labels=["spam", "ham"]
)

classification_results = classification_report(
    y_test,
    best_predictions,
    output_dict=True
)

training_report = {
    "best_model": best_model_name,
    "best_f1_score": round(best_f1_score, 2),
    "total_records": int(len(data)),
    "training_records": int(len(x_train)),
    "testing_records": int(len(x_test)),
    "results": results,
    "confusion_matrix": {
        "true_positive": int(matrix[0][0]),
        "false_negative": int(matrix[0][1]),
        "false_positive": int(matrix[1][0]),
        "true_negative": int(matrix[1][1])
    },
    "classification_report": classification_results
}

joblib.dump(best_model, "models/spam_model.pkl")

joblib.dump(vectorizer, "models/vectorizer.pkl")

with open("reports/model_metrics.json", "w") as file:
    json.dump(training_report, file, indent=4)

print(f"\nBest Model Saved: {best_model_name}")
print(f"Best F1 Score   : {best_f1_score:.2f}")

print("\nModel metrics saved successfully")