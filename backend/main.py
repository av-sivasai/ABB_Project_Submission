from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import io

from modules.analyzer import analyze_dataset
from modules.detector import detect_problem_type
from modules.recommender import recommend_models
from modules.preprocessing import preprocess_data
from modules.trainer import train_models

app = FastAPI(title="Adaptive AI Enterprise Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze")
async def analyze_csv(file: UploadFile = File(...)):
    contents = await file.read()
    df = pd.read_csv(io.BytesIO(contents))
    
    # Run analysis
    analysis = {
        "rows": df.shape[0],
        "columns": df.shape[1],
        "column_names": df.columns.tolist(),
        "data_types": {col: str(dt) for col, dt in df.dtypes.items()},
        "missing_values": df.isnull().sum().to_dict()
    }
    
    # Correlation matrix for numerical features
    numeric_df = df.select_dtypes(include=['number'])
    correlation = numeric_df.corr().to_dict() if not numeric_df.empty else {}
    
    return {
        "analysis": analysis,
        "correlation": correlation
    }

@app.post("/api/train")
async def train_model(
    file: UploadFile = File(...),
    target_column: str = Form("")
):
    contents = await file.read()
    df = pd.read_csv(io.BytesIO(contents))
    
    # 1. Detect Problem
    problem_type = detect_problem_type(df, target_column)
    
    # 2. Recommend Models
    models = recommend_models(problem_type)
    
    # 3. Preprocess
    X, y = preprocess_data(df, target_column)
    
    # 4. Train
    results = train_models(X, y, problem_type)
    
    # Generate insights
    best_model = max(results, key=results.get) if results else "N/A"
    
    return {
        "problem_type": problem_type,
        "recommended_models": models,
        "results": results,
        "insights": f"The best performing model is {best_model} with a score of {results.get(best_model, 0):.4f}."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
