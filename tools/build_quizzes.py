"""Builds the GitHub copy of each quiz.

Reads the quiz code in quizzes/src/<name>.js (copied from GoPlus Media Storage),
swaps old Sassy Funnels addresses for GoPlus ones, and writes
quizzes/<name>/index.html. Run from the repository folder:
    python3 tools/build_quizzes.py
"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent

# Each quiz: clean folder name -> page title
QUIZZES = {
    "how-do-you-go-quiet": "How do you go quiet? | Women Need Connection",
    "relationship-drifting": "Is your relationship drifting? | Women Need Connection",
    "woman-in-the-room": "Are you the woman in the room? | Women Need Connection",
    "what-going-quiet-costs": "What does going quiet cost you? | Women Need Connection",
}

OLD = "services.leadconnectorhq.com/hooks/Hf8xY4cnAxgIAUuAS3v9/webhook-trigger/"
NEW = "services.leadconnectorhq.com/hooks/1c9yr9nz1RAhczmH66u6/webhook-trigger/"
# Sassy webhook id -> GoPlus webhook id (answers go to GoPlus)
HOOKS = {
    "45c957b9-9b3a-411d-9614-ef8c71d434be": "abc7c73c-6468-48d6-a8c1-2ebfe792a44d",  # woman in the room
    "bdc5d81e-c284-461f-afd0-ee6969ac9d1f": "de14c812-a147-4010-9008-253ff42ca704",  # silent signal
    "bde55d82-3247-4113-8958-e634c8ee135a": "ceb8524c-99e2-47ef-8f57-c1857765a7b6",  # drifting
    "2825efa8-e1d4-4165-a987-81cbf4422e24": "51b163cd-6951-4da2-a122-7d6533a02bc3",  # self-silencing A
    "1fa9b9db-ae85-40e2-bb86-2b08d1e39916": "c135f2fd-12d6-4e24-a509-0327b29ef50b",  # self-silencing B
}
# Other old addresses -> new addresses (filled in once the GoPlus pages are final)
LINKS = {}

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<style>html,body{{margin:0;background:#1f1d2a}}</style>
</head>
<body>
<div id="wnc-quiz"></div>
<script>
{code}
</script>
</body>
</html>
"""

for name, title in QUIZZES.items():
    code = (ROOT / "quizzes/src" / f"{name}.js").read_text()
    for old_id, new_id in HOOKS.items():
        code = code.replace(OLD + old_id, NEW + new_id)
    for old, new in LINKS.items():
        code = code.replace(old, new)
    if "Hf8xY4cnAxgIAUuAS3v9" in code:
        raise SystemExit(f"{name}: still sends answers to Sassy Funnels")
    out = ROOT / "quizzes" / name / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(PAGE.format(title=title, code=code.replace("</script", "<\\/script")))
    print("built", out.relative_to(ROOT))
