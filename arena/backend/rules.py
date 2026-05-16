def check_rules(categories: list, hour: int) -> list:
    unlocked = []
    
    # Sinergia 1: Café Nocturno (Coffee + Noche)
    if "Coffee" in categories and hour >= 18:
        unlocked.append({
            "id": "night_owl",
            "name": "Búho Nocturno",
            "effect": "Progreso x2 en tu próximo desayuno",
            "rarity": "Common"
        })
        
    # Sinergia 2: Martes de Bajón / Cheat Meal (Burger + Alcohol)
    if "Burger" in categories and "Alcohol" in categories:
        unlocked.append({
            "id": "cheat_meal",
            "name": "Sinergia: Bajón Épico",
            "effect": "15% de probabilidad de combo gratis el jueves",
            "rarity": "Legendary"
        })
        
    # Sinergia 3: Sugar Rush (Coffee + Dessert)
    if "Coffee" in categories and "Dessert" in categories:
        unlocked.append({
            "id": "sugar_rush",
            "name": "Subidón de Azúcar",
            "effect": "+50 Fichas Meta de progreso inmediato",
            "rarity": "Rare"
        })
        
    return unlocked