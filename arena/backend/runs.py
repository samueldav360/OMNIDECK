# Estado global simulado en memoria para evitar configuraciones pesadas de DB en el Hackathon
DB_MOCK_STATE = {
    "level": 4,
    "xp": 420,
    "current_run": {
        "week": 1,
        "visits_completed": 0,
        "boss_target": 3,
        "boss_defeated": False
    },
    "active_modifiers": [
        {"name": "Lucky Thursday", "effect": "+5% drop rate los jueves"}
    ]
}

def update_run_state(new_synergies: list) -> dict:
    global DB_MOCK_STATE
    
    # Avanzar progreso de visitas hacia el Boss Blind
    if not DB_MOCK_STATE["current_run"]["boss_defeated"]:
        DB_MOCK_STATE["current_run"]["visits_completed"] += 1
        
        if DB_MOCK_STATE["current_run"]["visits_completed"] >= DB_MOCK_STATE["current_run"]["boss_target"]:
            DB_MOCK_STATE["current_run"]["boss_defeated"] = True
            DB_MOCK_STATE["xp"] += 200 # Bono de XP por vencer al jefe
            
    # Inyectar nuevos modificadores si se descubrieron sinergias
    for syn in new_synergies:
        if syn["name"] not in [m["name"] for m in DB_MOCK_STATE["active_modifiers"]]:
            DB_MOCK_STATE["active_modifiers"].append({
                "name": syn["name"],
                "effect": syn["effect"]
            })
            
    return DB_MOCK_STATE

def get_current_profile() -> dict:
    return DB_MOCK_STATE