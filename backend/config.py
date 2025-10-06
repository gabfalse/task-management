import os

class Config:
    # db default menggunakan xampp mysql
    SQLALCHEMY_DATABASE_URI = "mysql+pymysql://root:@localhost/task_manager_db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = "supersecretkey"
