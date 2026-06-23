import json
from pathlib import Path

analysis = json.loads(Path('graphify-out/.graphify_analysis.json').read_text(encoding='utf-8'))

# Show top communities by size
communities = analysis['communities']
sizes = {k: len(v) for k, v in communities.items()}
top = sorted(sizes.items(), key=lambda x: x[1], reverse=True)[:15]
for cid, size in top:
    members = communities[cid][:4]
    print(f'Community {cid} ({size} nodes): {members}')
