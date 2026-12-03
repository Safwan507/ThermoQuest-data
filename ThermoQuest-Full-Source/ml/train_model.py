"""Fit three small KNN regressors from the approved CSV; export portable browser models.
Python uses scikit-learn. Browser inference is independently checked against these predictions.
"""
from pathlib import Path
import csv, json, hashlib, platform
import numpy as np
import sklearn
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsRegressor
from sklearn.tree import DecisionTreeRegressor
from sklearn.pipeline import make_pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from prepare_data import prepare, ROOT, COLUMNS
SEED=301;K=3

def three_neighbor_weights(distances):
    # Equal-distance boundary cases all participate, avoiding arbitrary tied-neighbor order.
    d=np.round(distances,12)
    cutoff=np.sort(d,axis=1)[:,K-1:K]
    weights=np.where(d<=cutoff,1/np.maximum(d,1e-15),0.)
    exact=d==0
    has_exact=exact.any(axis=1)
    weights[has_exact]=exact[has_exact].astype(float)
    return weights

def metrics(y,p):return {'mae':float(mean_absolute_error(y,p)),'rmse':float(np.sqrt(mean_squared_error(y,p))),'r2':float(r2_score(y,p))}
def save_csv(path,rows):
    with path.open('w',newline='',encoding='utf-8') as f:
        w=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n');w.writeheader();w.writerows(rows)
def run():
    rows=prepare();data=ROOT/'data';web=ROOT/'dist/data';web.mkdir(exist_ok=True,parents=True)
    model={'version':'2.2.0','origin':'approved_120_synthetic_energy_balance_cases','features':['heat_kw','net_work_kw'],'models':{}}
    report={'version':'2.2.0','seed':SEED,'python':platform.python_version(),'numpy':np.__version__,'sklearn':sklearn.__version__,'csv_rows':120,'unique_energy_cases':40,'note':'Synthetic energy-accounting cases, not plant measurements. Refrigeration and heat-pump numeric feature/label pairs coincide. All four power cycles share 20 equivalent cases and one power model. Effective independent test feature groups: eight, not 24. No general accuracy claim.','split':'Fixed 80/20 holdout, 16 training and four test cases per family. Equivalent cases across cycles use identical split. Minimum k=3, equal-distance boundary neighbors included with inverse-distance weights; baseline tree depth=3 fixed in advance; no hyperparameter tuning on test.','families':{}}
    source=data/'ThermoQuest-Cycles-120.csv';report['source_sha256']=hashlib.sha256(source.read_bytes()).hexdigest()
    assignments=[];predictions=[];parity=[]
    for family,cycle in [('cooling','refrigeration'),('heating','heat_pump'),('power','rankine')]:
        selected=[(i+2,r) for i,r in enumerate(rows) if r['cycle']==cycle]
        x=np.array([[r['heat_kw'],abs(r['work_in_kw']-r['work_out_kw'])] for _,r in selected]);y=np.array([r['target_value'] for _,r in selected])
        # Matching order, seed and feature groups enforce the same split across equivalent families.
        train,test=train_test_split(np.arange(20),test_size=.2,random_state=SEED)
        m=make_pipeline(StandardScaler(),KNeighborsRegressor(n_neighbors=len(train),weights=three_neighbor_weights,algorithm='brute')).fit(x[train],y[train])
        tree=DecisionTreeRegressor(max_depth=3,random_state=SEED).fit(x[train],y[train])
        p=m.predict(x[test]);t=tree.predict(x[test]);scale=m[0]
        model['models'][family]={'k':K,'boundary_ties':'include_all','distance_round_decimals':12,'mean':scale.mean_.tolist(),'scale':scale.scale_.tolist(),'bounds':np.array([x.min(axis=0),x.max(axis=0)]).T.tolist(),'training':[[float(x[i,0]),float(x[i,1]),float(y[i]),int(selected[i][0])] for i in train]}
        report['families'][family]={'unique_cases':20,'train':16,'test':4,'target':'eta_fraction' if family=='power' else 'cop','knn':metrics(y[test],p),'decision_tree':metrics(y[test],t)}
        for i in range(20):assignments.append({'family':family,'source_csv_row':selected[i][0],'heat_kw':x[i,0],'net_work_kw':x[i,1],'split':'train' if i in train else 'test'})
        for j,i in enumerate(test):predictions.append({'family':family,'source_csv_row':selected[i][0],'heat_kw':x[i,0],'net_work_kw':x[i,1],'reference':y[i],'knn_prediction':p[j],'tree_prediction':t[j],'absolute_error':abs(y[i]-p[j])})
        probes=np.vstack([x[test],x[train[:2]],[[35,12],[45,17]] if family!='power' else [[175,45],[225,55]]])
        for point,value in zip(probes,m.predict(probes)):parity.append({'family':family,'heat':point[0],'net':point[1],'python_prediction':float(value)})
    for file,obj in [('ml-metrics.json',report),('ml-parity.json',parity)]:
        (data/file).write_text(json.dumps(obj,indent=2)+'\n')
    save_csv(data/'ml-splits.csv',assignments);save_csv(data/'ml-test-predictions.csv',predictions)
    (web/'cycle_model.json').write_text(json.dumps(model,separators=(',',':'))+'\n')
    (web/'ml-metrics.json').write_bytes((data/'ml-metrics.json').read_bytes())
    for file in ['ThermoQuest-Cycles-120.csv','cycles-numeric.csv','ml-test-predictions.csv']:(web/file).write_bytes((data/file).read_bytes())
    downloads={name:(data/name).read_text(encoding='utf-8-sig') for name in ['ThermoQuest-Cycles-120.csv','cycles-numeric.csv','ml-test-predictions.csv']}
    (web/'ml-downloads.json').write_text(json.dumps(downloads)+'\n')
    print(json.dumps(report,indent=2))
if __name__=='__main__':run()
