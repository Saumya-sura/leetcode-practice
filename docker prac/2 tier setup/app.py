import os
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def index():
    return jsonify(
        status="ok",
        env=os.getenv("APP_ENV", "development"),
        user=os.getenv("USER", "unknown")
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)