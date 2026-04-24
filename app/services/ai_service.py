import json
from openai import OpenAI
from ..utils.config import settings
from fastapi import HTTPException

client = OpenAI(api_key=settings.OPENAI_API_KEY)

def generate_goal_plan(goal: str, duration_days: int):
    if not settings.OPENAI_API_KEY:
        raise HTTPException(
            status_code=500, 
            detail="OpenAI API key not configured"
        )

    prompt = f"""
    You are an expert life coach and project manager. 
    Create a structured execution plan for the following goal: "{goal}"
    The plan should span exactly {duration_days} days.
    
    Return the response ONLY as a valid JSON object in the following format:
    {{
      "day1": ["task 1", "task 2"],
      "day2": ["task 3", "task 4"],
      ...
    }}
    
    Ensure the tasks are actionable, specific, and progressive.
    """

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a helpful assistant that outputs only JSON."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"}
        )
        
        plan_content = response.choices[0].message.content
        return json.loads(plan_content)
    
    except Exception as e:
        print(f"Error generating plan: {e}")
        raise HTTPException(
            status_code=500, 
            detail=f"Failed to generate plan: {str(e)}"
        )
