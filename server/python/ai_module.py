import pandas as pd
import numpy as np
import json
import os
import sys
import requests
import re  # Regex for cleaning JSON
from dotenv import load_dotenv

# Load .env file
load_dotenv()

# Gemini API key check
gemini_api_key = os.getenv("GEMINI_API_KEY")

# ---------------------
# Gemini Client (Fixed)
# ---------------------
class GeminiClient:
    def __init__(self, api_key):
        if not api_key:
            raise ValueError("GEMINI_API_KEY is missing")
        self.api_key = api_key
        self.model = "gemini-2.5-flash"
        self.endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{self.model}:generateContent?key={self.api_key}"

    def generate_text(self, prompt, max_tokens=8192): # Increased tokens
        headers = {
            "Content-Type": "application/json"
        }
        
        data = {
            "contents": [{
                "parts": [{"text": prompt}]
            }],
            "generationConfig": {
                "maxOutputTokens": max_tokens,
                "temperature": 0.5, # Thoda kam kiya taake random output na aye
                "responseMimeType": "application/json" # Gemini ko force karein JSON deny k liye
            }
        }

        response = requests.post(self.endpoint, headers=headers, json=data)
        # print(response)

        if response.status_code != 200:
            raise Exception(f"Gemini API Error: {response.status_code} | {response.text}")

        try:
            return response.json()['candidates'][0]['content']['parts'][0]['text']
        except (KeyError, IndexError):
            raise Exception("Invalid response structure from Gemini")

# Initialize Client
# Note: Initializing here is fine, but safer inside functions to avoid global scope errors
client = GeminiClient(api_key=gemini_api_key)

# ---------------------
# Helper: Clean JSON String
# ---------------------
def clean_json_response(response_text):
    """
    Gemini often wraps JSON in markdown code blocks (```json ... ```).
    This function removes them to prevent json.loads() from crashing.
    """
    if "```" in response_text:
        # Regex to capture content inside ```json ... ``` or just ``` ... ```
        match = re.search(r"```(?:json)?(.*?)```", response_text, re.DOTALL)
        if match:
            return match.group(1).strip()
    return response_text.strip()

# ---------------------
# Metadata generation
# ---------------------
def generate_metadata(df, sample_size=5):
    columns = []
    # Use object conversion safely to avoid pandas warnings
    sample_rows = df.head(sample_size).astype(str)
    
    for col in df.columns:
        col_data = df[col]
        
        # Safe calculations
        missing_count = col_data.isna().sum()
        total_count = len(col_data)
        missing_pct = round((missing_count / total_count) * 100, 2) if total_count > 0 else 0
        
        unique_vals = col_data.nunique()
        
        col_meta = {
            "name": col,
            "type": str(col_data.dtypes),
            "missing_pct": missing_pct,
            "unique_values": unique_vals,
            "sample_values": sample_rows[col].tolist()
        }
        columns.append(col_meta)
    return columns

# ---------------------
# AI Recommendation
# ---------------------
def get_ai_recommendations(metadata):
    prompt = f"""
    You are a Data Engineering Assistant.
    I have a dataset with the following metadata: {json.dumps(metadata, default=str)}
    
    Suggest data cleaning and feature engineering steps.
    Strictly return ONLY valid JSON with no extra text. Format:
    {{
      "columns": [{{"name": "...", "missing_action": "...", "outlier_action": "...", "scale": "...", "encode": "...", "explanation": "..."}}],
      "feature_suggestions": [{{"name": "...", "formula": "...", "explanation": "..."}}]
    }}
    """
    
    raw_response = client.generate_text(prompt)
    
    # Clean the Markdown before parsing
    clean_json = clean_json_response(raw_response)
    
    try:
        return json.loads(clean_json)
    except json.JSONDecodeError:
        # Fallback if AI sends bad JSON
        return {
            "error": "Failed to parse AI response", 
            "raw_response": raw_response
        }

# ---------------------
# File reader
# ---------------------
def read_file(file_path):
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")
        
    ext = os.path.splitext(file_path)[1].lower()
    if ext == ".csv":
        return pd.read_csv(file_path)
    elif ext in [".xls", ".xlsx"]:
        return pd.read_excel(file_path)
    else:
        raise ValueError("Unsupported file format. Only CSV or Excel allowed.")

# ---------------------
# Main function
# ---------------------
def main():
    # Wrap everything in try-except so Node.js always gets JSON output
    try:
        if len(sys.argv) < 2:
            raise ValueError("No arguments provided. Expected JSON string.")

        args_json = sys.argv[1]
        args = json.loads(args_json)
        
        file_path = args.get("file_path")
        if not file_path:
            raise ValueError("file_path is missing in arguments")

        df = read_file(file_path)
        metadata = generate_metadata(df)
        recommendations = get_ai_recommendations(metadata)
        
        # Success Output
        print(json.dumps(recommendations, default=str))

    except Exception as e:
        # Failure Output (Formatted for Node.js to read safely)
        error_response = {
            "status": "error",
            "message": str(e)
        }
        print(json.dumps(error_response))

if __name__ == "__main__":
    main()