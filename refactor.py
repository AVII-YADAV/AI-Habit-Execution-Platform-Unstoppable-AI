import os
import shutil
import re

ROOT_DIR = r"e:\gym"

def ensure_dir(path):
    if not os.path.exists(path):
        os.makedirs(path)

def move_file(src, dest):
    if os.path.exists(src):
        ensure_dir(os.path.dirname(dest))
        # If dest exists and is a file, remove it first to overwrite
        if os.path.exists(dest) and os.path.isfile(dest):
            os.remove(dest)
        shutil.move(src, dest)
        print(f"Moved {src} -> {dest}")

def move_dir_contents(src_dir, dest_dir):
    if not os.path.exists(src_dir):
        return
    ensure_dir(dest_dir)
    for item in os.listdir(src_dir):
        s = os.path.join(src_dir, item)
        d = os.path.join(dest_dir, item)
        if os.path.isdir(s):
            move_dir_contents(s, d)
        else:
            move_file(s, d)

# 1. ROOT STRUCTURE
backend_dir = os.path.join(ROOT_DIR, "backend")
ensure_dir(backend_dir)

# Move backend components
move_dir_contents(os.path.join(ROOT_DIR, "app"), os.path.join(backend_dir, "app"))
move_dir_contents(os.path.join(ROOT_DIR, "alembic"), os.path.join(backend_dir, "alembic"))
for f in ["requirements.txt", "alembic.ini"]:
    move_file(os.path.join(ROOT_DIR, f), os.path.join(backend_dir, f))

# 2. BACKEND REFACTORING
app_dir = os.path.join(backend_dir, "app")
ensure_dir(os.path.join(app_dir, "core"))
ensure_dir(os.path.join(app_dir, "db"))
ensure_dir(os.path.join(app_dir, "models"))
ensure_dir(os.path.join(app_dir, "schemas"))

# Move files
move_file(os.path.join(app_dir, "utils", "config.py"), os.path.join(app_dir, "core", "config.py"))
move_file(os.path.join(app_dir, "utils", "security.py"), os.path.join(app_dir, "core", "security.py"))
move_file(os.path.join(app_dir, "database.py"), os.path.join(app_dir, "db", "database.py"))
move_file(os.path.join(app_dir, "models.py"), os.path.join(app_dir, "models", "__init__.py"))
move_file(os.path.join(app_dir, "schemas.py"), os.path.join(app_dir, "schemas", "__init__.py"))

# Fix Backend Imports
backend_replacements = [
    (r'from \.utils\.config import', r'from .core.config import'),
    (r'from \.\.utils\.config import', r'from ..core.config import'),
    (r'from \.utils import security', r'from .core import security'),
    (r'from \.\.utils import security', r'from ..core import security'),
    (r'from \.database import', r'from .db.database import'),
    (r'from \.\.database import', r'from ..db.database import'),
    (r'from \.models import', r'from .models import'), # should still work if it's __init__.py
    (r'from \.\.models import', r'from ..models import'),
    (r'from \.schemas import', r'from .schemas import'),
    (r'from \.\.schemas import', r'from ..schemas import'),
    (r'from \.\. import schemas, models', r'from .. import schemas, models'),
    (r'from \. import schemas, models', r'from . import schemas, models'),
]

for root, _, files in os.walk(app_dir):
    for file in files:
        if file.endswith(".py"):
            filepath = os.path.join(root, file)
            with open(filepath, "r", encoding="utf-8") as f:
                content = f.read()
            original = content
            for old, new in backend_replacements:
                content = re.sub(old, new, content)
            
            # Special case for main.py where it imports models from .database
            if file == "main.py":
                content = content.replace("from .database import engine, Base", "from .db.database import engine, Base")
            
            if content != original:
                with open(filepath, "w", encoding="utf-8") as f:
                    f.write(content)
                print(f"Updated imports in {filepath}")

# Clean up empty backend dirs
for d in ["utils"]:
    d_path = os.path.join(app_dir, d)
    if os.path.exists(d_path) and not os.listdir(d_path):
        os.rmdir(d_path)

# 3. FRONTEND REFACTORING
frontend_dir = os.path.join(ROOT_DIR, "frontend")
comp_dir = os.path.join(frontend_dir, "components")
ensure_dir(os.path.join(comp_dir, "ui"))
ensure_dir(os.path.join(comp_dir, "layout"))
ensure_dir(os.path.join(comp_dir, "shared"))

layout_files = ["Sidebar.tsx", "Navbar.tsx", "PublicNavbar.tsx", "Footer.tsx", "LayoutWrapper.tsx"]
shared_files = ["StreakCard.tsx", "TaskCard.tsx", "ProgressBar.tsx", "EmptyState.tsx", "GoalForm.tsx"]
ui_files = ["Button.tsx", "Input.tsx"] # Already in ui, but just in case

for f in layout_files:
    move_file(os.path.join(comp_dir, f), os.path.join(comp_dir, "layout", f))
for f in shared_files:
    move_file(os.path.join(comp_dir, f), os.path.join(comp_dir, "shared", f))

# Fix Frontend Imports
frontend_replacements = [
    (r'@/components/Sidebar', r'@/components/layout/Sidebar'),
    (r'@/components/Navbar', r'@/components/layout/Navbar'),
    (r'@/components/PublicNavbar', r'@/components/layout/PublicNavbar'),
    (r'@/components/Footer', r'@/components/layout/Footer'),
    (r'@/components/LayoutWrapper', r'@/components/layout/LayoutWrapper'),
    (r'@/components/StreakCard', r'@/components/shared/StreakCard'),
    (r'@/components/TaskCard', r'@/components/shared/TaskCard'),
    (r'@/components/ProgressBar', r'@/components/shared/ProgressBar'),
    (r'@/components/EmptyState', r'@/components/shared/EmptyState'),
    (r'@/components/GoalForm', r'@/components/shared/GoalForm'),
]

for root, _, files in os.walk(frontend_dir):
    for file in files:
        if file.endswith((".tsx", ".ts")):
            filepath = os.path.join(root, file)
            with open(filepath, "r", encoding="utf-8") as f:
                content = f.read()
            original = content
            
            for old, new in frontend_replacements:
                content = content.replace(old, new)
            
            # Special case for relative imports inside LayoutWrapper
            if file == "LayoutWrapper.tsx":
                content = content.replace("from './Sidebar'", "from './Sidebar'")
                content = content.replace("from './Navbar'", "from './Navbar'")
                content = content.replace("from './PublicNavbar'", "from './PublicNavbar'")
                content = content.replace("from './Footer'", "from './Footer'")
                
            if content != original:
                with open(filepath, "w", encoding="utf-8") as f:
                    f.write(content)
                print(f"Updated imports in {filepath}")

print("Refactoring script completed.")
