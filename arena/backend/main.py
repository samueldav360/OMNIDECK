from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import random

# Importaciones de submódulos lógicos
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from rules import check_rules
from drops import generate_drop
from ai import analyze_behavior
from runs import update_run_state, get_current_profile

app = FastAPI(title="OMNIDECK Core Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class CartItem(BaseModel):
    id: str
    name: str
    category: str

class WebhookPayload(BaseModel):
    user_id: str
    timestamp: str  # Formato "HH:MM" para simular tiempo
    items: List[CartItem]
    total: float

@app.post("/api/webhook/pos")
async def pos_webhook(payload: WebhookPayload):
    # 1. Extraer categorías e información de tiempo
    item_categories = [item.category for item in payload.items]
    hour = int(payload.timestamp.split(":")[0])
    
    # 2. Ejecutar Sistema 2 (Motor de Gamificación: Reglas y Combos)
    discovered_synergies = check_rules(item_categories, hour)
    
    # 3. Ejecutar Sistema 2B (Sistema de Probabilidades: Loot Drop)
    loot_drop = generate_drop()
    
    # 4. Ejecutar Sistema 4 (IA Adaptativa: Clasificación Contextual)
    ai_profile_label = analyze_behavior(item_categories, hour)
    
    # 5. Ejecutar Sistema 3 (Actualizar Perfil del Usuario y Run Semanal)
    updated_run = update_run_state(discovered_synergies)
    
    return {
        "success": True,
        "ai_analysis": {
            "profile": ai_profile_label,
            "message": f"Adaptando drops para perfil [{ai_profile_label}]"
        },
        "gamification": {
            "synergies_unlocked": discovered_synergies,
            "loot": loot_drop
        },
        "player_state": updated_run
    }

@app.get("/api/player/profile")
async def player_profile():
    return get_current_profile()