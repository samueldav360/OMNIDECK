def analyze_behavior(categories: list, hour: int) -> str:
    # Simula un modelo de clustering que etiqueta el comportamiento en tiempo real
    if "Alcohol" in categories or hour >= 21:
        return "Night Explorer (Alta propensión al riesgo)"
    elif "Coffee" in categories and hour < 11:
        return "Routine Buyer (Consumidor de alta retención lineal)"
    elif "Dessert" in categories:
        return "Sugar Hedonist (Sensible a drops de gratificación inmediata)"
    else:
        return "Dynamic Foodie"