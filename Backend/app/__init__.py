from flask import Flask
from flask_cors import CORS
from flask_mail import Mail
from pymongo import MongoClient
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

mail = Mail()

def create_app():
    app = Flask(__name__)
    
    # Configuration
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key')
    app.config['MONGO_URI'] = os.getenv('MONGO_URI', 'mongodb://localhost:27017/authapp')
    
    # Email configuration
    app.config['MAIL_SERVER'] = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
    app.config['MAIL_PORT'] = int(os.getenv('MAIL_PORT', 587))
    app.config['MAIL_USE_TLS'] = os.getenv('MAIL_USE_TLS', 'True').lower() in ['true', '1', 't']
    app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
    app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
    app.config['MAIL_DEFAULT_SENDER'] = os.getenv('MAIL_DEFAULT_SENDER')
    
    # Social Login Configuration
    app.config['GOOGLE_CLIENT_ID'] = os.getenv('GOOGLE_CLIENT_ID')
    app.config['GOOGLE_CLIENT_SECRET'] = os.getenv('GOOGLE_CLIENT_SECRET')
    app.config['GITHUB_CLIENT_ID'] = os.getenv('GITHUB_CLIENT_ID')
    app.config['GITHUB_CLIENT_SECRET'] = os.getenv('GITHUB_CLIENT_SECRET')
    app.config['CLIENT_URL'] = os.getenv('CLIENT_URL', 'http://localhost:3000')
    
    # Initialize extensions
    CORS(app, origins=app.config['CLIENT_URL'].split(','), supports_credentials=True)
    mail.init_app(app)
    
    # MongoDB connection - FIXED: Remove mock fallback as it doesn't store data
    try:
        client = MongoClient(app.config['MONGO_URI'])
        # Test the connection
        client.admin.command('ping')
        app.db = client.get_database()
        print("Connected to MongoDB successfully!")
    except Exception as e:
        print(f"Failed to connect to MongoDB: {str(e)}")
        raise e  # Don't continue without a real database
    
    # Initialize OAuth
    from app.routes.social_auth import init_oauth
    init_oauth(app)
    
    # Register blueprints
    from app.routes.auth import auth_bp
    from app.routes.social_auth import social_auth_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(social_auth_bp, url_prefix='/api/auth')
    
    return app