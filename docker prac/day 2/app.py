import os
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/health")
def health():
    return jsonify(status="healthy"), 200

@app.route("/")
def index():
    return jsonify(
        service="health-api",
        env=os.getenv("APP_ENV", "staging")
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)