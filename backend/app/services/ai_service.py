import google.generativeai as genai
from app.core.config import settings
import json
import re

class AIService:
    def __init__(self):
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)
            self.model = genai.GenerativeModel('gemini-pro')
        else:
            self.model = None

    async def generate_roadmap(self, goal_text: str, duration_days: int = 30):
        if not self.model:
            # Fallback for development if no API key
            return self._get_mock_roadmap(goal_text, duration_days)

        prompt = f"""
        Act as a high-performance execution coach. 
        Create a precise, daily actionable roadmap for the following goal: "{goal_text}"
        Duration: {duration_days} days.
        
        Requirements:
        1. Output MUST be valid JSON.
        2. Format: {{"day1": ["Task 1", "Task 2"], "day2": ["Task 3"], ...}}
        3. Each day should have 1-3 specific, high-intent tasks.
        4. Focus on consistency and progressive overload.
        
        JSON Output:
        """
        
        response = self.model.generate_content(prompt)
        try:
            # Extract JSON from response if it contains markdown markers
            json_match = re.search(r'\{.*\}', response.text, re.DOTALL)
            if json_match:
                return json.loads(json_match.group())
            return json.loads(response.text)
        except Exception:
            return self._get_mock_roadmap(goal_text, duration_days)

    def _get_mock_roadmap(self, goal_text, duration):
        roadmap = {}
        for i in range(1, duration + 1):
            roadmap[f"day{i}"] = [
                f"Initial research for {goal_text}",
                f"Setup basic environment for {goal_text}",
                f"Complete hour 1 of execution"
            ] if i == 1 else [f"Execute core step {i} for {goal_text}"]
        return roadmap

ai_service = AIService()
