from flask import Flask, send_from_directory
import webbrowser
import threading
import os

app = Flask(__name__, static_folder="mrx-hackers-site/src", static_url_path="")

@app.route("/")
def root():
    return send_from_directory(app.static_folder, "index.html")

@app.route("/<path:path>")
def static_files(path):
    return send_from_directory(app.static_folder, path)

def open_browser():
    webbrowser.open("http://127.0.0.1:5000/")

if __name__ == "__main__":
    threading.Timer(1, open_browser).start()
    app.run(debug=False)