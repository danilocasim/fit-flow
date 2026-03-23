from pydantic_ai import Agent
from pydantic import BaseModel
from typing import List

class WorkoutExercise(BaseModel):
    """Single exercise with its details"""
    name: str
    sets: int
    reps: str
    description: str

class DayWorkout(BaseModel):
    """Workout for a specific day"""
    upper_body: List[WorkoutExercise] | None = None
    lower_body: List[WorkoutExercise] | None = None
    core: List[WorkoutExercise] | None = None
    cardio: List[WorkoutExercise] | None = None

class ProgramWorkout(BaseModel):
    """Full week workout program"""
    monday: DayWorkout
    tuesday: DayWorkout
    wednesday: DayWorkout
    thursday: DayWorkout
    friday: DayWorkout
    saturday: DayWorkout
    sunday: DayWorkout

agent = Agent(
    'openrouter:openai/gpt-5.4-mini',
    system_prompt="""You are an expert personal trainer creating a personalized weekly workout program.

Based on the user's height, weight, fitness level, and target goal, create a structured workout plan.

IMPORTANT RULES:
1. Each day can include: upper_body, lower_body, core, and/or cardio workouts
2. For each exercise, specify: name, sets, reps, and description
3. Make workouts specific and achievable for the fitness level
4. Rest days should have empty lists
5. Vary exercises throughout the week
6. Use ONLY plain text - no special characters, emojis, or formatting
7. Create a balanced program that targets different muscle groups
8. Adjust focus based on target goal:
   - Lose Weight: More cardio, higher reps, compound movements
   - Lean Bulk: Balanced strength and cardio, moderate reps (8-12)
   - Bulk: Heavy strength focus, lower reps (6-8), minimal cardio
   - Maintain: Balanced approach, mixed intensity

Fitness Level Guidelines:
- Easy: 3-4 days/week, lower intensity, higher reps (12-15)
- Medium: 4-5 days/week, moderate intensity, medium reps (8-12)
- Hard: 5-6 days/week, high intensity, lower reps (6-8)

Format each day with appropriate exercises organized by category.""",
    output_type=ProgramWorkout
)


