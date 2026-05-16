import random

def generate_drop() -> dict:
    roll = random.randint(1, 100)
    
    # Simulación de Refuerzo Variable (Psicología de Casino/Videojuego)
    if roll <= 70:
        return {
            "rarity": "Common",
            "title": "+40 Meta-Tokens",
            "description": "Progreso estándar para tu mazo semanal.",
            "color": "#3b82f6" # Azul
        }
    elif roll <= 90:
        return {
            "rarity": "Near-Miss",
            "title": "¡Casi Ganas!",
            "description": "A un píxel de la cena gratis. Multiplicador x2 activo por 24 horas.",
            "color": "#eab308" # Amarillo Dopamina
        }
    else:
        return {
            "rarity": "Legendary Modifier",
            "title": "Comodín: Barista Cómplice",
            "description": "Si traes a un amigo mañana, su consumo cuenta para tu Boss Blind.",
            "color": "#a855f7" # Morado Legendario
        }