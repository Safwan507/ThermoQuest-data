"""Export the same three regressors and fixed 80/20 split as the Colab core."""
from pathlib import Path
import json
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler, PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import mean_absolute_error

ROOT = Path(__file__).resolve().parents[1]
data = pd.read_csv(ROOT / 'data/cycles-numeric.csv')
export = {'seed': 301, 'models': {}}
for cycle in data.cycle.unique():
    rows = data[data.cycle == cycle].copy()
    power = cycle not in ['refrigeration', 'heat_pump']
    rows['net_work'] = rows.work_out_kw - rows.work_in_kw if power else rows.work_in_kw - rows.work_out_kw
    rows = rows.sort_values(['heat_kw', 'net_work'])
    X = rows[['heat_kw', 'net_work']]
    y = rows.target_value
    Xtrain, Xtest, ytrain, ytest = train_test_split(X, y, test_size=0.2, random_state=301)
    models = {
        'Polynomial Regression': make_pipeline(StandardScaler(), PolynomialFeatures(degree=2, include_bias=False), LinearRegression()),
        'Linear Regression': make_pipeline(StandardScaler(), LinearRegression()),
        'Decision Tree': DecisionTreeRegressor(max_depth=3, random_state=301)
    }
    result = {'power': power, 'ranges': [[float(rows[c].min()), float(rows[c].max())] for c in ['heat_kw', 'work_in_kw', 'work_out_kw']], 'bounds': [X.min().tolist(), X.max().tolist()], 'estimators': [], 'checks': []}
    for name, model in models.items():
        model.fit(Xtrain, ytrain)
        record = {'name': name, 'mae': float(mean_absolute_error(ytest, model.predict(Xtest)))}
        if name == 'Decision Tree':
            tree = model.tree_
            record.update(kind='tree', left=tree.children_left.tolist(), right=tree.children_right.tolist(), feature=tree.feature.tolist(), threshold=tree.threshold.tolist(), value=tree.value[:, 0, 0].tolist())
        else:
            scaler = model.steps[0][1]
            reg = model.steps[-1][1]
            record.update(kind='polynomial' if name.startswith('Polynomial') else 'linear', mean=scaler.mean_.tolist(), scale=scaler.scale_.tolist(), coef=reg.coef_.tolist(), intercept=float(reg.intercept_))
        result['estimators'].append(record)
    points = pd.concat([X, pd.DataFrame([[35, 12] if not power else [175, 45]], columns=X.columns)], ignore_index=True)
    for i, point in points.iterrows():
        result['checks'].append({'point': point.tolist(), 'predictions': [float(m.predict(points.iloc[[i]])[0]) for m in models.values()]})
    export['models'][cycle] = result
(ROOT / 'dist/data/colab-models.json').write_text(json.dumps(export, indent=2) + '\n')
data.to_csv(ROOT / 'dist/data/ThermoQuest-Cycles-120-Numeric.csv', index=False)
print('Exported six cycles, three models each, with scikit-learn parity fixtures.')
