from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .core.config import settings
from .api import applications as applications_router
from .api import notes as notes_router
from .api import status_histories as status_histories_router

from .models import application  # noqa: F401
from .models import note  # noqa: F401
from .models import status_history  # noqa: F401


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield


app = FastAPI(
    title="Application Tracker API",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


app.include_router(applications_router.router)
app.include_router(notes_router.router)
app.include_router(status_histories_router.router)
