from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.database import Base, engine
from core.config import settings
from routes import auth, users, products

# Cria as tabelas no banco de dados se não existirem
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="API para o sistema de Supermercado (React + FastAPI)",
    version="1.0.0"
)

# Configuração de CORS (permitir o frontend React local)
origins = [
    "http://localhost:5173", # Vite padrão
    "http://localhost:5174", # Porta alternativa do Vite
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir rotas
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(products.router)

@app.get("/")
def root():
    return {"message": "Bem-vindo à API do Supermercado"}
