"""Cities dataset importer - SEO Master Pro by Obaid Mughal.

The dataset ships in five parts (cities.part1.csv ... cities.part5.csv)
so it fits GitHub upload limits. This importer reads the parts in order
as one stream; to rebuild the single file instead, run:
    cat cities.part*.csv > cities.csv
"""

import csv
import glob
import os


def _rows():
    here = os.path.dirname(os.path.abspath(__file__))
    single = os.path.join(here, "cities.csv")
    if os.path.exists(single):
        files = [single]
    else:
        files = sorted(glob.glob(os.path.join(here, "cities.part*.csv")))
    for path in files:
        with open(path, "r", newline="", encoding="utf-8") as cities_file:
            yield from csv.reader(cities_file)


def data(limit=10):
    count = 0
    for row in _rows():
        if len(row) < 8:
            continue
        city_name = row[1]
        country_name = row[7]
        print(city_name, " ", country_name)
        count += 1
        if count >= limit:
            break


if __name__ == "__main__":
    data()
