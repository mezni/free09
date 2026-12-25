from fastapi import FastAPI

from enterprise_agent_platform.api.auth import router as auth_router
from enterprise_agent_platform.api.health import router as health_router
from enterprise_agent_platform.core.config import get_settings

settings = get_settings()
app = FastAPI(title=settings.app_name, version="0.1.0", debug=settings.debug)

# Keep the historical root health endpoint stable for local checks.
app.include_router(health_router)
app.include_router(health_router, prefix=settings.api_v1_prefix)
app.include_router(auth_router, prefix=settings.api_v1_prefix)
