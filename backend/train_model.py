import json
import os

import joblib
import pandas as pd

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    f1_score,
    precision_score,
    recall_score
)
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.svm import LinearSVC


dataset_path = "data/spam.csv"

dataframe = pd.read_csv(
    dataset_path,
    encoding="latin-1"
)

dataframe = dataframe.iloc[:, :2]

dataframe.columns = [
    "label",
    "message"
]

dataframe["message"] = dataframe["message"].astype(str)

x = dataframe["message"]

y = dataframe["label"]

x_train, x_test, y_train, y_test = train_test_split(
    x,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

models = {
    "Logistic Regression": LogisticRegression(max_iter=1000),
    "Multinomial Naive Bayes": MultinomialNB(),
    "Linear SVM": LinearSVC()
}

results = []

best_model = None
best_pipeline = None
best_f1_score = 0

os.makedirs("models", exist_ok=True)
os.makedirs("reports", exist_ok=True)

for model_name, model in models.items():

    pipeline = Pipeline([
        (
            "tfidf",
            TfidfVectorizer(
                stop_words="english",
                lowercase=True
            )
        ),
        (
            "classifier",
            model
        )
    ])

    pipeline.fit(
        x_train,
        y_train
    )

    predictions = pipeline.predict(x_test)

    accuracy = accuracy_score(
        y_test,
        predictions
    )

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
        best_model = model_name
        best_pipeline = pipeline

joblib.dump(
    best_pipeline,
    "models/spam_classifier.pkl"
)

summary = {
    "best_model": best_model,
    "best_f1_score": round(float(best_f1_score), 2),
    "all_results": results
}

with open(
    "reports/model_results.json",
    "w"
) as file:
    json.dump(
        summary,
        file,
        indent=4
    )

print("Best model saved successfully")

print(f"Selected Model : {best_model}")

print(f"Best F1 Score  : {best_f1_score:.2f}")