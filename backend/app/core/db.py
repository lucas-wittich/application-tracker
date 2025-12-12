from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

from .config import settings

# SQLAlchemy engine
engine = create_engine(
    settings.database_url,
    echo=False,   # set True if you want to see SQL in logs
    future=True,
)

# Session factory
SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False,
    future=True,
)


Base = declarative_base()


def get_db():
    """
    FastAPI dependency that provides a database session and ensures it is
    closed after the request.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
