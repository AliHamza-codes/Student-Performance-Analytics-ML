# main.py - The "Brain" of your Student Analytics System
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware

# 1. Start the App
app = FastAPI()

# 2. Allow the Frontend to talk to the Backend
# This is important so your React app doesn't get blocked by security
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In a real project, we would put our website URL here
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Load our Merged Data
# We load the file you just created!
df = pd.read_csv("student_performance_final.csv")

# 4. Define what a "Login Request" looks like
class LoginRequest(BaseModel):
    username: str
    password: str

# 5. The "Home" Route (Just to check if it's working)
@app.get("/")
def read_root():
    return {"status": "Online", "message": "Student System Backend is Running"}

# 6. The "Login" Route (The Portal)
@app.post("/login")
def login(request: LoginRequest):
    # We search our CSV for the student username
    # We convert both to strings to be safe
    user = df[df['username'].astype(str) == str(request.username)]

    if not user.empty:
        # Check if the password matches
        correct_password = str(user.iloc[0]['password'])
        if str(request.password) == correct_password:
            # If successful, send student details back!
            student_data = user.iloc[0].to_dict()
            return {
                "status": "success",
                "message": "Login Successful",
                "user_details": student_data
            }
    
    # If anything is wrong, send an error
    raise HTTPException(status_code=401, detail="Invalid Username or Password")