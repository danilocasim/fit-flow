from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from workout_program_generator import agent
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/data")
async def data():
    res = await agent.run("height: 5'6, weight: 70kg, preferences level: hard")    
    return {"message": res.output }

class WorkoutRequest(BaseModel):
    height: str
    weight: str
    preferences: str
    target_goal: str

@app.post("/prompt")
async def prompt(request: WorkoutRequest):
    res = await agent.run(f"height: {request.height}, weight: {request.weight}, preferences level: {request.preferences}, target goal: {request.target_goal}")    
    return {"message": res.output}