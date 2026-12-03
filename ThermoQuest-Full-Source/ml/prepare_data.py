"""Validate the approved 120-case CSV and resolve its restricted Excel formulas.
No eval, Excel installation, extra generated cases or changes to the source CSV.
"""
from pathlib import Path
import csv, math, argparse
ROOT=Path(__file__).resolve().parents[1]
COLUMNS=['cycle','target_type','heat_kw','work_in_kw','work_out_kw','target_value']
CYCLES=['refrigeration','heat_pump','rankine','brayton','otto','diesel']

def prepare(source=None, destination=None):
    source=Path(source) if source else ROOT/'data/ThermoQuest-Cycles-120.csv'
    destination=Path(destination) if destination else ROOT/'data/cycles-numeric.csv'
    with source.open(encoding='utf-8-sig',newline='') as f:
        reader=csv.DictReader(f)
        if reader.fieldnames!=COLUMNS:raise ValueError('Unexpected CSV columns.')
        original=list(reader)
    if len(original)!=120:raise ValueError('Expected exactly 120 cases.')
    result=[];counts={c:0 for c in CYCLES};seen=set()
    for line,row in enumerate(original,2):
        cycle=row['cycle'];typ=row['target_type']
        if cycle not in CYCLES:raise ValueError(f'Unknown cycle on row {line}')
        if typ!=('COP' if cycle in CYCLES[:2] else 'efficiency'):raise ValueError('Wrong target type.')
        q,wi,wo=[float(row[k]) for k in COLUMNS[2:5]]
        if not all(math.isfinite(v) for v in [q,wi,wo]) or q<=0 or min(wi,wo)<0:raise ValueError('Invalid heat or work.')
        expected_formula=f'=C{line}/(D{line}-E{line})' if typ=='COP' else f'=(E{line}-D{line})/C{line}'
        raw=row['target_value'].strip()
        if raw.startswith('=') and raw!=expected_formula:raise ValueError(f'Unsupported formula on row {line}')
        net=wi-wo if typ=='COP' else wo-wi
        if net<=0 or (typ=='efficiency' and net>=q) or (cycle=='heat_pump' and net>q):raise ValueError('Invalid modeled balance.')
        answer=q/net if typ=='COP' else net/q
        if not raw.startswith('=') and not math.isclose(float(raw),answer,rel_tol=1e-9):raise ValueError('Incorrect numeric label.')
        key=(cycle,q,wi,wo)
        if key in seen:raise ValueError('Duplicate within a cycle.')
        seen.add(key);counts[cycle]+=1
        result.append({**row,'heat_kw':q,'work_in_kw':wi,'work_out_kw':wo,'target_value':answer})
    if any(v!=20 for v in counts.values()):raise ValueError('Expected 20 cases per cycle.')
    destination.parent.mkdir(parents=True,exist_ok=True)
    with destination.open('w',encoding='utf-8',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=COLUMNS,lineterminator='\n');writer.writeheader();writer.writerows(result)
    return result

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--source');parser.add_argument('--output');args=parser.parse_args()
    print(f'Validated {len(prepare(args.source,args.output))} cases; numeric labels ready.')
