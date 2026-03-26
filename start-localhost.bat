@echo off
cd /d "%~dp0"
echo Starting CreatorFlowRD on http://localhost:8000
echo Keep this window open while testing in the browser.
py -m uvicorn main:app --reload --port 8000
