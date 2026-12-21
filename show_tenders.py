import json
from datetime import date

with open("tenders.json") as file:
    tenders = json.load(file)

word = input("Search: ").lower()
found = 0

for tender in tenders:
    if word in tender["title"].lower():
        closing = date.fromisoformat(tender["closing_date"])
        days = (closing - date.today()).days
        status = f"{days} days left" if days >= 0 else "Closed"
        print(tender["title"], "|", tender["category"], "|", status)
        found += 1

if found == 0:
    print("No results")