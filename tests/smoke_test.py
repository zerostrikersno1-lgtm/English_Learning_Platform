import json, pathlib, re, sys
root=pathlib.Path(__file__).resolve().parents[1]
files=list((root/'data').glob('*.json'))
assert len(files)==9, f'Expected 9 JSON content files, found {len(files)}'
data={p.stem:json.loads(p.read_text(encoding='utf-8')) for p in files}
for name,items in data.items():
    assert isinstance(items,list), name
    ids=[x.get('id') for x in items]
    assert all(ids), f'missing id in {name}'
    assert len(ids)==len(set(ids)), f'duplicate IDs in {name}'
assert len(data['grammar'])>=15
assert len(data['sentence-transformation'])>=20
assert len(data['quizzes'])>=20
for q in data['quizzes']:
    assert 0 <= q['answer'] < len(q['options'])
    assert q.get('explanation')
html=(root/'index.html').read_text()
for asset in ['css/style.css','js/storage.js','js/quiz-engine.js','js/app.js']:
    assert asset in html and (root/asset).exists(), asset
for p in files:
    assert p.stat().st_size>10
print('PASS: JSON parsing, unique IDs, quiz answer bounds, minimum content and local asset references.')
print('Counts:', {k:len(v) for k,v in data.items()})
