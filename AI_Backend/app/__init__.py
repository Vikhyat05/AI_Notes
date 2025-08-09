from flask import Flask
from openai import OpenAI
from config import configObject
from app.routes import hb
from flask_cors import CORS

def createApp(config_class = configObject):
    app = Flask(__name__)
    CORS(app)

    app.config.from_object(config_class)

    app.openai_client = OpenAI(api_key=app.config["OPENAI_API_KEY"])

    app.register_blueprint(hb)
    
    return app
    