import unittest,csv,tempfile
from pathlib import Path
from prepare_data import prepare,ROOT,COLUMNS
class PrepareTests(unittest.TestCase):
    def test_approved_formulas_are_numeric_and_source_unchanged(self):
        src=ROOT/'data/ThermoQuest-Cycles-120.csv';before=src.read_bytes()
        with tempfile.TemporaryDirectory() as d:
            rows=prepare(src,Path(d)/'numeric.csv');self.assertEqual(len(rows),120);self.assertEqual(rows[0]['target_value'],4.0);self.assertEqual(rows[40]['target_value'],.35)
        self.assertEqual(src.read_bytes(),before)
    def test_unapproved_formula_is_rejected(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'input.csv'
            p.write_bytes((ROOT/'data/ThermoQuest-Cycles-120.csv').read_bytes().replace(b'=C2/(D2-E2)',b'=HYPERLINK("bad")',1))
            with self.assertRaises(ValueError):prepare(p,Path(d)/'numeric.csv')
    def test_incorrect_numeric_target_is_rejected(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'input.csv';p.write_bytes((ROOT/'data/ThermoQuest-Cycles-120.csv').read_bytes().replace(b'=C2/(D2-E2)',b'999',1))
            with self.assertRaises(ValueError):prepare(p,Path(d)/'numeric.csv')
if __name__=='__main__':unittest.main()
