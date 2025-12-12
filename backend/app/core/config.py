import os
from pydantic import BaseModel, Field


class Settings(BaseModel):
    # Backend
    backend_host: str = Field(default_factory=lambda: os.getenv("BACKEND_HOST", "0.0.0.0"))
    backend_port: int = Field(default_factory=lambda: int(os.getenv("BACKEND_PORT", "8000")))

    # Database (PostgreSQL)
    db_user: str = Field(default_factory=lambda: os.getenv("POSTGRES_USER", "jobtracker"))
    db_password: str = Field(default_factory=lambda: os.getenv("POSTGRES_PASSWORD", "jobtracker"))
    db_name: str = Field(default_factory=lambda: os.getenv("POSTGRES_DB", "jobtracker"))
    db_host: str = Field(default_factory=lambda: os.getenv("POSTGRES_HOST", "db"))
    db_port: int = Field(default_factory=lambda: int(os.getenv("POSTGRES_PORT", "5432")))

    # RabbitMQ
    rabbitmq_host: str = Field(default_factory=lambda: os.getenv("RABBITMQ_HOST", "broker"))
    rabbitmq_port: int = Field(default_factory=lambda: int(os.getenv("RABBITMQ_PORT", "5672")))
    rabbitmq_user: str = Field(default_factory=lambda: os.getenv("RABBITMQ_USER", "guest"))
    rabbitmq_password: str = Field(default_factory=lambda: os.getenv("RABBITMQ_PASSWORD", "guest"))

    # CORS / frontend
    frontend_origin: str = Field(default_factory=lambda: os.getenv("FRONTEND_ORIGIN", "http://localhost:5173"))

    @property
    def database_url(self) -> str:
        """
        Example: postgresql://jobtracker:jobtracker@db:5432/jobtracker
        """
        return (
            f"postgresql://{self.db_user}:{self.db_password}"
            f"@{self.db_host}:{self.db_port}/{self.db_name}"
        )


settings = Settings()
