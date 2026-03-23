# FitFlow - AI-Powered Workout Program Generator

FitFlow is an intelligent fitness application that generates personalized weekly workout programs tailored to your unique goals, experience level, and body metrics. Powered by advanced AI, FitFlow creates structured, achievable training plans that adapt to your specific needs.

## Features

- **Personalized Workout Generation**: AI-driven program creation based on your profile
- **Customizable Parameters**:
  - Height and weight metrics
  - Experience level (Beginner, Intermediate, Advanced)
  - Target goal (Lose Weight, Lean Bulk, Bulk, Maintain)
  
- **Structured Weekly Plans**: 7-day workout programs organized by:
  - Upper Body exercises
  - Lower Body exercises
  - Core training
  - Cardio sessions
  
- **Detailed Exercise Information**: Each exercise includes:
  - Exercise name
  - Sets and reps
  - Description and form guidance
  
- **Intelligent Goal-Based Adjustments**:
  - **Lose Weight**: More cardio, higher reps, compound movements
  - **Lean Bulk**: Balanced strength and cardio with moderate intensity
  - **Bulk**: Heavy strength focus with lower reps and minimal cardio
  - **Maintain**: Balanced approach with mixed intensity
  
- **Clean, Human-Centered Interface**: Modern design focused on usability without unnecessary visual clutter

## Tech Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **Pydantic AI**: AI-powered data generation and validation
- **Claude AI**: Advanced language model for intelligent program generation
- **OpenRouter**: API gateway for AI model access

### Frontend
- **React**: Modern JavaScript UI library
- **Vite**: Lightning-fast build tool and dev server
- **CSS3**: Organic, warm color palette with custom styling

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 16+
- OpenRouter API key (for AI model access)

### Backend Setup

1. Create and activate virtual environment:
```bash
cd /Users/danilo/workshop
python -m venv .venv
source .venv/bin/activate
```

2. Install dependencies:
```bash
pip install fastapi uvicorn pydantic-ai
```

3. Configure API key:
```bash
export OPENROUTER_API_KEY="your-api-key"
```

4. Start the backend server:
```bash
fastapi dev main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

### POST `/prompt`
Generates a personalized workout program.

**Request body:**
```json
{
  "height": "5'10",
  "weight": "180lbs",
  "preferences": "medium",
  "target_goal": "lean_bulk"
}
```

**Response:**
```json
{
  "message": {
    "monday": {
      "upper_body": [
        {
          "name": "Barbell Bench Press",
          "sets": 4,
          "reps": "8-10",
          "description": "Primary chest movement for lean bulk"
        }
      ],
      "lower_body": [],
      "core": [],
      "cardio": []
    },
    "tuesday": { ... },
    ...
  }
}
```

## Project Structure

```
workshop/
├── main.py                              # FastAPI backend
├── workout_program_generator.py        # AI agent configuration
├── README.md                            # This file
├── pyproject.toml                       # Python project config
├── frontend/
│   ├── src/
│   │   ├── App.jsx                     # Main React component
│   │   ├── App.css                     # Warm, organic styling
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── __pycache__/
```

## How It Works

1. **User Input**: Enter your height, weight, experience level, and fitness goal
2. **AI Processing**: The Claude AI model analyzes your profile and generates a tailored program
3. **Structured Output**: A complete 7-day workout plan with specific exercises and guidance
4. **Visual Presentation**: Results displayed in an intuitive weekly card layout

## Design Philosophy

FitFlow emphasizes:
- **Simplicity**: Clean interface without unnecessary complexity
- **Personalization**: Every program is unique to your goals
- **Accessibility**: Beginner-friendly while supporting advanced users
- **Clarity**: Easy-to-read exercise descriptions and structured layouts
- **Human-Centered Design**: Warm colors and organic styling that feels designed by a person, not AI

## Fitness Level Progression

- **Beginner**: 3-4 workouts/week, focus on form and fundamentals
- **Intermediate**: 4-5 workouts/week, balanced strength and conditioning
- **Advanced**: 5-6 workouts/week, periodized training with intensity focus

## Future Enhancements

- Nutrition planning integration
- Progress tracking dashboard
- Workout history and analytics
- Mobile app
- Video exercise demonstrations
- Community features and sharing
- Adaptive program adjustments based on feedback
- Export to PDF functionality
- Integration with fitness trackers

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature suggestions.

## License

This project is open source and available for personal and educational use.

## Support

For issues, questions, or feedback, please open an issue in the project repository.

---

**FitFlow** - Created with attention to detail for fitness enthusiasts and developers
# fit-flow
