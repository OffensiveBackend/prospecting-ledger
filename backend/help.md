py -m venv backend\.venv
.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
python -m  uvicorn app:app --host 127.0.0.1 --port 8000 --reload