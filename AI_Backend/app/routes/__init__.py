from flask import Blueprint

hb = Blueprint('/home',__name__)

from app.routes import routes
