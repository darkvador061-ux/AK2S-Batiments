import json
from pathlib import Path

# Save new chunk to cache
from graphify.cache import save_semantic_cache
new_chunk = json.loads(Path('graphify-out/.graphify_chunk_01.json').read_text(encoding='utf-8'))
save_semantic_cache(new_chunk.get('nodes', []), new_chunk.get('edges', []), new_chunk.get('hyperedges', []))

# Merge cached + new
cached = json.loads(Path('graphify-out/.graphify_cached.json').read_text(encoding='utf-8')) if Path('graphify-out/.graphify_cached.json').exists() else {'nodes':[],'edges':[],'hyperedges':[]}
all_nodes = cached['nodes'] + new_chunk.get('nodes', [])
all_edges = cached['edges'] + new_chunk.get('edges', [])
all_hyperedges = cached.get('hyperedges', []) + new_chunk.get('hyperedges', [])

seen = set()
deduped = []
for n in all_nodes:
    if n['id'] not in seen:
        seen.add(n['id'])
        deduped.append(n)

merged = {'nodes': deduped, 'edges': all_edges, 'hyperedges': all_hyperedges, 'input_tokens': 0, 'output_tokens': 0}
Path('graphify-out/.graphify_semantic.json').write_text(json.dumps(merged, indent=2, ensure_ascii=False), encoding='utf-8')
print(f'Semantic: {len(deduped)} nodes, {len(all_edges)} edges ({len(cached["nodes"])} cached + {len(new_chunk.get("nodes",[]))} new)')
