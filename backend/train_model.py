import json
import os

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
from sklearn.pipeline import Pipeline
from sklearn.svm import LinearSVC


data = pd.read_csv(
    "data/spam.csv",
    encoding="latin-1"
)

data = data.iloc[:, :2]

data.columns = [
    "label",
    "message"
]

data = data.dropna()

data["message"] = data["message"].astype(str)

features = data["message"]
labels = data["label"]

x_train, x_test, y_train, y_test = train_test_split(
    features,
    labels,
    test_size=0.2,
    random_state=42,
    stratify=labels
)

models = {
    "Naive Bayes": MultinomialNB(),
    "Logistic Regression": LogisticRegression(max_iter=1000),
    "Linear SVM": LinearSVC()
}

results = []
best_pipeline = None
best_model_name = ""
best_f1_score = 0
best_predictions = []

os.makedirs("models", exist_ok=True)
os.makedirs("reports", exist_ok=True)

print("\nModel Training Results\n")

for model_name, model in models.items():
    pipeline = Pipeline([
        (
            "tfidf",
            TfidfVectorizer(
                stop_words="english",
                lowercase=True,
                ngram_range=(1, 2),
                max_features=5000
            )
        ),
        (
            "classifier",
            model
        )
    ])

    pipeline.fit(x_train, y_train)

    predictions = pipeline.predict(x_test)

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
        "accuracy": round(float(accuracy), 2),
        "precision": round(float(precision), 2),
        "recall": round(float(recall), 2),
        "f1_score": round(float(f1), 2)
    }

    results.append(result)

    print(model_name)
    print(f"Accuracy  : {accuracy:.2f}")
    print(f"Precision : {precision:.2f}")
    print(f"Recall    : {recall:.2f}")
    print(f"F1 Score  : {f1:.2f}")
    print("-" * 40)

    if f1 > best_f1_score:
        best_f1_score = f1
        best_pipeline = pipeline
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
    "best_f1_score": round(float(best_f1_score), 2),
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

joblib.dump(
    best_pipeline,
    "models/spam_classifier.pkl"
)

with open("reports/model_metrics.json", "w") as file:
    json.dump(
        training_report,
        file,
        indent=4
    )

print(f"\nBest Model Saved: {best_model_name}")
print(f"Best F1 Score   : {best_f1_score:.2f}")
print("\nModel metrics saved successfully")