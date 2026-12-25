import sys
from pathlib import Path

# Add the backend app directory to the Python path
# so that `app` package and `enterprise_agent_platform` are importable
backend_app = Path(__file__).parent.parent / "app"
if str(backend_app) not in sys.path:
    sys.path.insert(0, str(backend_app))

# Also add the parent directory for enterprise_agent_platform if needed
backend_parent = Path(__file__).parent.parent
if str(backend_parent) not in sys.path:
    sys.path.insert(0, str(backend_parent))
