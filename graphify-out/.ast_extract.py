import json
from pathlib import Path

if __name__ == '__main__':
    from graphify.extract import collect_files, extract

    detect = json.loads(Path('graphify-out/.graphify_detect.json').read_text(encoding='utf-8'))
    code_files = [Path(f) for f in detect.get('files', {}).get('code', [])]

    if code_files:
        result = extract(code_files, cache_root=Path('.'))
        Path('graphify-out/.graphify_ast.json').write_text(
            json.dumps(result, indent=2, ensure_ascii=False), encoding='utf-8'
        )
        n = len(result['nodes'])
        e = len(result['edges'])
        print(f'AST: {n} nodes, {e} edges')
    else:
        Path('graphify-out/.graphify_ast.json').write_text(
            json.dumps({'nodes':[],'edges':[],'input_tokens':0,'output_tokens':0}), encoding='utf-8'
        )
        print('No code files')
