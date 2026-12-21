import json

tenders = [
    {"title": "Solar Panel Cleaning", "category": "Energy", "closing_date": "2027-01-07"},
    {"title": "Veterinary Dispensary and LAC Building, Puri", "category": "Works", "closing_date": "2026-12-26"},
    {"title": "12 Wi-Fi Access Points", "category": "Tech", "closing_date": "2026-12-28"},
    {"title": "Gas Filter Cartridges", "category": "Energy", "closing_date": "2027-01-02"},
    {"title": "Hire of Road Roller", "category": "Works", "closing_date": "2026-12-26"},
]

with open("tenders.json", "w") as file:
    json.dump(tenders, file, indent=4)

print("Saved", len(tenders), "tenders")