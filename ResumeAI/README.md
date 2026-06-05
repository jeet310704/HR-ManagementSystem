ResumeAI API

This folder contains a small Flask API used by the recruitment routes to compute resume-job match scores.

Quick start (Windows):

1. Create a virtual environment and activate it:

```powershell
python -m venv venv
venv\Scripts\activate
```

2. Install dependencies:

```powershell
pip install -r requirements.txt
```

3. Run the API:

```powershell
python API/resume-ai-api.py
```

Notes:
- The API listens on port 5000 by default (`http://127.0.0.1:5000`).
- The `Model/` directory is expected to contain a `resume_jd_match_model` SentenceTransformer folder and a `resume_jd_match_model.pkl` regressor file. If those are not present, you may need to prepare or download them separately.
- If `requirements.txt` fails to install heavy packages like `torch`, consider installing `torch` from the official instructions for your CUDA/CPU environment before `pip install -r requirements.txt`.
