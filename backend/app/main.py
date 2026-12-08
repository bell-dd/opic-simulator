from fastapi import FastAPI

app = FastAPI(title="OPIc Simulator")


@app.get("/api/health")
def health():
    return {"status": "ok"}
